import { useCallback, useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayContent } from '../data/birthdayContent';

const PREF_KEY = 'sonai_birthday_music_pref';

/**
 * Soft Web Audio API romantic music-box fallback
 * Used gracefully if public/music/our-song.mp3 is not present yet.
 */
function createMusicBoxPlayer() {
  let ctx = null;
  let masterGain = null;
  let intervalId = null;
  let step = 0;

  // Gentle F-major / romantic lullaby arpeggio (Hz)
  const melody = [
    261.63, 329.63, 392.0, 523.25,
    293.66, 349.23, 440.0, 523.25,
    220.0, 261.63, 329.63, 392.0,
    174.61, 220.0, 261.63, 349.23,
    261.63, 329.63, 392.0, 493.88,
    220.0, 261.63, 329.63, 440.0,
    196.0, 246.94, 293.66, 392.0,
    196.0, 261.63, 329.63, 392.0,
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

  const playNote = (freq, duration = 1.35) => {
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
    overtoneGain.gain.value = 0.1;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.045);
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
      playNote(melody[step % melody.length], 1.5);
      step += 1;
      intervalId = window.setInterval(() => {
        playNote(melody[step % melody.length], 1.5);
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
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const customAvailableRef = useRef(null); // null = unknown, true = ready, false = missing

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = sessionStorage.getItem(PREF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Boolean(parsed.muted);
      }
    } catch {
      // Ignore storage errors
    }
    return false;
  });
  const [usingFallback, setUsingFallback] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const persistPref = useCallback((playing, muted) => {
    try {
      sessionStorage.setItem(PREF_KEY, JSON.stringify({ playing, muted }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.stop();
    }
    setIsPlaying(false);
  }, []);

  const startPlayback = useCallback(async () => {
    const startFallback = () => {
      if (!synthRef.current) {
        synthRef.current = createMusicBoxPlayer();
      }
      synthRef.current.start(isMuted);
      setUsingFallback(true);
      setIsPlaying(true);
      persistPref(true, isMuted);
    };

    if (customAvailableRef.current === false) {
      startFallback();
      return;
    }

    try {
      if (!audioRef.current) {
        const audio = new Audio(music.src);
        audio.loop = true;
        audio.preload = 'none';
        audio.volume = isMuted ? 0 : 0.65;
        audioRef.current = audio;
      }

      audioRef.current.muted = isMuted;
      audioRef.current.volume = isMuted ? 0 : 0.65;

      // Verify custom audio exists before noisy error
      if (customAvailableRef.current === null) {
        const head = await fetch(music.src, { method: 'HEAD' }).catch(() => null);
        const contentType = head?.headers?.get('content-type') || '';
        const isAudioResponse =
          head && head.ok && !contentType.includes('text/html');
        customAvailableRef.current = Boolean(isAudioResponse);
      }

      if (!customAvailableRef.current) {
        startFallback();
        return;
      }

      await audioRef.current.play();
      setUsingFallback(false);
      setIsPlaying(true);
      persistPref(true, isMuted);
    } catch {
      customAvailableRef.current = false;
      startFallback();
    }
  }, [isMuted, music.src, persistPref]);

  // Trigger start only after explicit user interaction on welcome screen
  useEffect(() => {
    if (autoStartSignal > 0 && shouldPlayOnUnlock) {
      startPlayback();
    }
  }, [autoStartSignal, shouldPlayOnUnlock, startPlayback]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, []);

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
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      audioRef.current.volume = nextMuted ? 0 : 0.65;
    }
    if (synthRef.current) {
      synthRef.current.setMuted(nextMuted);
    }
    persistPref(isPlaying, nextMuted);
  };

  return (
    <div className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5">
      <motion.div
        layout
        className="flex items-center gap-2 rounded-full border border-[#F8DCC5]/55 bg-[#8B1538]/88 px-2.5 py-2 text-[#FFF0F3] shadow-[0_14px_34px_-10px_rgba(74,10,32,0.6)] backdrop-blur-xl"
      >
        {/* Play/Pause Button */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? music.pauseLabel : music.playLabel}
          title={isPlaying ? music.pauseLabel : music.playLabel}
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF4D8D] to-[#C9184A] text-white shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying && (
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-0 rounded-full border border-[#F8DCC5]/70"
            />
          )}
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>

        {/* Animated Sound Indicator / Label Toggle */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={music.title}
          className="flex items-center gap-2 pr-1 text-left"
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
                <span className="block font-semibold text-white">{music.title}</span>
                <span className="block text-[10px] text-[#F8DCC5]/85">
                  {isPlaying
                    ? usingFallback
                      ? music.fallbackNote
                      : music.pauseLabel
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
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#FFF0F3] transition-colors hover:bg-white/22"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </motion.div>
    </div>
  );
}
