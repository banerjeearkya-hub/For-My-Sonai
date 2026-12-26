import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayContent } from '../data/birthdayContent';

const PREF_KEY = 'sonai_birthday_music_pref';

/**
 * Load the official YouTube IFrame API script once.
 */
let ytApiPromise = null;
function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API unavailable'));
      }
    };

    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('Failed to load YouTube API'));
      document.head.appendChild(tag);
    }

    // Safety timeout so offline/blocked users fall back cleanly
    window.setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        reject(new Error('YouTube API timed out'));
      }
    }, 9000);
  });

  return ytApiPromise;
}

/**
 * Soft Web Audio API romantic music-box fallback
 * Used gracefully if YouTube embed is blocked or offline.
 */
function createMusicBoxPlayer() {
  let ctx = null;
  let masterGain = null;
  let intervalId = null;
  let step = 0;

  // Gentle Happy-Birthday-inspired / romantic lullaby notes (Hz)
  const melody = [
    261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
    261.63, 261.63, 293.66, 261.63, 392.0, 349.23,
    261.63, 261.63, 523.25, 440.0, 349.23, 329.63, 293.66,
    466.16, 466.16, 440.0, 349.23, 392.0, 349.23,
  ];

  const ensureContext = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.14;
      masterGain.connect(ctx.destination);
    }
    return true;
  };

  const playNote = (freq, duration = 1.2) => {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.08;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.3, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  };

  return {
    start(muted = false) {
      if (!ensureContext()) return false;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.14, ctx.currentTime, 0.08);
      if (intervalId) return true;
      playNote(melody[step % melody.length], 1.25);
      step += 1;
      intervalId = window.setInterval(() => {
        playNote(melody[step % melody.length], 1.25);
        step += 1;
      }, 620);
      return true;
    },
    stop() {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    },
    setMuted(muted) {
      if (ctx && masterGain) {
        masterGain.gain.setTargetAtTime(muted ? 0 : 0.14, ctx.currentTime, 0.08);
      }
    },
    destroy() {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        masterGain = null;
      }
    },
  };
}

export default function MusicPlayer({ autoStartSignal = 0, shouldPlayOnUnlock = false }) {
  const { music } = birthdayContent;
  const youtubeId = music.youtubeId;

  const ytHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const ytFailedRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const synthRef = useRef(null);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingYT, setIsLoadingYT] = useState(Boolean(youtubeId));
  const [usingFallback, setUsingFallback] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = sessionStorage.getItem(PREF_KEY);
      if (saved) {
        return Boolean(JSON.parse(saved).muted);
      }
    } catch {
      // Ignore storage errors
    }
    return false;
  });

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const persistPref = useCallback((playing, muted) => {
    try {
      sessionStorage.setItem(PREF_KEY, JSON.stringify({ playing, muted }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const startFallback = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = createMusicBoxPlayer();
    }
    synthRef.current.start(isMutedRef.current);
    setUsingFallback(true);
    setIsPlaying(true);
    setIsLoadingYT(false);
    persistPref(true, isMutedRef.current);
  }, [persistPref]);

  const stopAll = useCallback(() => {
    pendingPlayRef.current = false;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore
      }
    }
    if (synthRef.current) {
      synthRef.current.stop();
    }
    setIsPlaying(false);
  }, []);

  // Initialize official YouTube IFrame Player
  useEffect(() => {
    if (!youtubeId) {
      setIsLoadingYT(false);
      return undefined;
    }

    let cancelled = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !ytHostRef.current) return;

        ytPlayerRef.current = new YT.Player(ytHostRef.current, {
          height: '180',
          width: '240',
          videoId: youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playlist: youtubeId, // Required for looping single video
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              setIsLoadingYT(false);
              try {
                event.target.setVolume(72);
                if (isMutedRef.current) {
                  event.target.mute();
                } else {
                  event.target.unMute();
                }
                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  event.target.playVideo();
                }
              } catch {
                // Wait for direct click
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = event.data;
              if (state === YT.PlayerState.PLAYING) {
                if (synthRef.current) synthRef.current.stop();
                setUsingFallback(false);
                setIsPlaying(true);
                persistPref(true, isMutedRef.current);
              } else if (state === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
                persistPref(false, isMutedRef.current);
              } else if (state === YT.PlayerState.ENDED) {
                try {
                  event.target.playVideo();
                } catch {
                  // Ignore
                }
              }
            },
            onError: () => {
              if (cancelled) return;
              ytFailedRef.current = true;
              setIsLoadingYT(false);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                startFallback();
              }
            },
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        ytFailedRef.current = true;
        setIsLoadingYT(false);
        if (pendingPlayRef.current) {
          pendingPlayRef.current = false;
          startFallback();
        }
      });

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore
        }
        ytPlayerRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, [youtubeId, persistPref, startFallback]);

  const startPlayback = useCallback(() => {
    if (!youtubeId || ytFailedRef.current) {
      startFallback();
      return;
    }

    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        if (isMutedRef.current) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
        ytPlayerRef.current.playVideo();
        setUsingFallback(false);
      } catch {
        startFallback();
      }
    } else {
      pendingPlayRef.current = true;
      setIsLoadingYT(true);
    }
  }, [youtubeId, startFallback]);

  // Trigger start only after explicit user interaction on welcome screen
  useEffect(() => {
    if (autoStartSignal > 0 && shouldPlayOnUnlock) {
      startPlayback();
    }
  }, [autoStartSignal, shouldPlayOnUnlock, startPlayback]);

  const togglePlay = () => {
    if (isPlaying) {
      stopAll();
      persistPref(false, isMuted);
    } else {
      startPlayback();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        if (nextMuted) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
      } catch {
        // Ignore
      }
    }
    if (synthRef.current) {
      synthRef.current.setMuted(nextMuted);
    }
    persistPref(isPlaying, nextMuted);
  };

  return (
    <>
      {/* Hidden official YouTube IFrame container (non-zero size for mobile playback compatibility) */}
      {youtubeId && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-[240px] right-0 h-[180px] w-[240px] overflow-hidden opacity-0"
        >
          <div ref={ytHostRef} />
        </div>
      )}

      {/* Floating Compact Bengali Music Control Pill */}
      <div className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5">
        <AnimatePresence>
          {expanded && music.youtubeUrl && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              className="mb-2 flex items-center justify-end"
            >
              <a
                href={music.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F8DCC5]/60 bg-[#8B1538]/92 px-3.5 py-1.5 text-xs font-medium text-[#FFF0F3] shadow-lg backdrop-blur-xl transition-colors hover:bg-[#A91642]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{music.openExternalLabel}</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          layout
          className="flex items-center gap-2 rounded-full border border-[#F8DCC5]/55 bg-[#8B1538]/88 px-2.5 py-2 text-[#FFF0F3] shadow-[0_14px_34px_-10px_rgba(74,10,32,0.6)] backdrop-blur-xl"
        >
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? music.pauseLabel : music.playLabel}
            title={isPlaying ? music.pauseLabel : music.playLabel}
            className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#FF4D8D] to-[#C9184A] text-white shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying && (
              <span
                aria-hidden="true"
                className="animate-pulse-ring absolute inset-0 rounded-full border border-[#F8DCC5]/70"
              />
            )}
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5" />
            )}
          </button>

          {/* Animated Sound Indicator / Label Toggle */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={music.title}
            className="flex cursor-pointer items-center gap-2 pr-1 text-left"
          >
            {isPlaying && !isMuted ? (
              <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
                <span className="eq-bar-1 w-[3px] rounded-full bg-[#F8DCC5]" />
                <span className="eq-bar-2 w-[3px] rounded-full bg-[#FF8CB8]" />
                <span className="eq-bar-3 w-[3px] rounded-full bg-[#F8DCC5]" />
                <span className="eq-bar-4 w-[3px] rounded-full bg-[#FFE0E8]" />
              </span>
            ) : (
              <Music2 className="h-4 w-4 text-[#F8DCC5]" />
            )}

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden whitespace-nowrap text-xs leading-tight"
                >
                  <span className="block font-semibold text-white">
                    {music.title}
                  </span>
                  <span className="block text-[10px] text-[#F8DCC5]/85">
                    {isPlaying
                      ? usingFallback
                        ? music.fallbackNote
                        : music.pauseLabel
                      : isLoadingYT
                        ? music.loadingNote
                        : music.playLabel}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mute / Unmute Button */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? music.unmuteLabel : music.muteLabel}
            title={isMuted ? music.unmuteLabel : music.muteLabel}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[#FFF0F3] transition-colors hover:bg-white/22"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </motion.div>
      </div>
    </>
  );
}
