import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp, Heart, Menu, X } from 'lucide-react';
import WelcomeScreen from './components/WelcomeScreen';
import BirthdayHero from './components/BirthdayHero';
import PhotoGallery from './components/PhotoGallery';
import LoveTimeline from './components/LoveTimeline';
import SpecialReasons from './components/SpecialReasons';
import LoveLetter from './components/LoveLetter';
import GiftSurprise from './components/GiftSurprise';
import FinalScreen from './components/FinalScreen';
import MusicPlayer from './components/MusicPlayer';
import LoveEffects from './components/LoveEffects';
import { birthdayContent } from './data/birthdayContent';

function LoveDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 -my-5 flex items-center justify-center px-6"
    >
      <div className="animate-divider-glow flex w-full max-w-xs items-center gap-3">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#FF4D8D]/50 to-[#C9184A]/65" />
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8DCC5]/90 bg-white/85 shadow-[0_0_20px_rgba(255,77,141,0.38)] backdrop-blur-sm">
          <Heart className="animate-heart-beat h-4 w-4 fill-[#FF4D8D] text-[#C9184A]" />
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#FF4D8D]/50 to-[#C9184A]/65" />
      </div>
    </div>
  );
}

export default function App() {
  const { meta, navigation } = birthdayContent;

  const [isLoading, setIsLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [autoStartSignal, setAutoStartSignal] = useState(0);
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.title = meta.browserTitle;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [meta.browserTitle]);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleEnter = (withMusic) => {
    setHasEntered(true);
    setShouldPlayMusic(Boolean(withMusic));
    if (withMusic) {
      setAutoStartSignal((n) => n + 1);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip">
        <LoveEffects />
        {/* Beautiful Bengali Loading Screen */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center text-[#FFF0F3]"
              style={{
                background:
                  'radial-gradient(circle at center, #c9184a 0%, #8b1538 55%, #470a1f 100%)',
              }}
              role="status"
              aria-live="polite"
            >
              <div className="relative mb-5 flex h-24 w-24 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-pulse-ring absolute inset-0 rounded-3xl border border-[#F8DCC5]/55"
                />
                <img
                  src="./pwa-192x192.png"
                  alt=""
                  className="animate-heart-beat h-20 w-20 rounded-3xl border border-[#F8DCC5]/45 shadow-[0_14px_38px_rgba(255,77,141,0.45)]"
                />
              </div>
              <p className="font-serif-bn text-lg font-medium text-[#FFE8EE] sm:text-xl">
                {meta.loadingText}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic Welcome Screen */}
        <AnimatePresence>
          {!isLoading && !hasEntered && (
            <WelcomeScreen key="welcome" onEnter={handleEnter} />
          )}
        </AnimatePresence>

        {/* Main Birthday Surprise Experience */}
        {hasEntered && (
          <>
            {/* Scroll Progress Indicator */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress }}
              className="fixed top-0 right-0 left-0 z-50 h-1 origin-left bg-gradient-to-r from-[#FF4D8D] via-[#C9184A] to-[#F8DCC5]"
            />

            {/* Floating Compact Navigation */}
            <header className="safe-top fixed top-2 right-0 left-0 z-40 px-3 sm:top-3 sm:px-5">
              <nav
                aria-label="প্রধান নেভিগেশন"
                className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/80 bg-white/78 px-4 py-2 shadow-[0_12px_32px_-12px_rgba(139,21,56,0.24)] backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('hero')}
                  className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#8B1538]"
                >
                  <Heart className="h-4 w-4 fill-[#FF4D8D] text-[#C9184A]" />
                  <span className="font-serif-bn truncate max-w-[170px] sm:max-w-none">
                    {meta.nicknameBn}-এর জন্মদিন
                  </span>
                </button>

                {/* Desktop Nav Links */}
                <div className="hidden items-center gap-1 md:flex">
                  {navigation.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className="cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium text-[#6B1531] transition-colors hover:bg-[#FFE0E8] hover:text-[#8B1538]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? 'মেনু বন্ধ করো' : 'মেনু খোলো'}
                  aria-expanded={mobileMenuOpen}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFE0E8]/80 text-[#8B1538] transition hover:bg-[#FFE0E8] md:hidden"
                >
                  {mobileMenuOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                </button>
              </nav>

              {/* Mobile Dropdown Menu */}
              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="mx-auto mt-2 max-w-4xl overflow-hidden rounded-3xl border border-white/85 bg-white/92 p-2.5 shadow-[0_18px_40px_-14px_rgba(139,21,56,0.3)] backdrop-blur-xl md:hidden"
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {navigation.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className="cursor-pointer rounded-2xl px-3 py-2.5 text-sm font-medium text-[#6B1531] transition-colors hover:bg-[#FFE0E8] hover:text-[#8B1538]"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </header>

            <main>
              <BirthdayHero />
              <LoveDivider />
              <PhotoGallery />
              <LoveDivider />
              <LoveTimeline />
              <LoveDivider />
              <SpecialReasons />
              <LoveDivider />
              <LoveLetter />
              <LoveDivider />
              <GiftSurprise />
              <LoveDivider />
            </main>

            <FinalScreen />

            {/* Back to Top Floating Button (bottom-left to avoid overlapping MusicPlayer) */}
            <AnimatePresence>
              {showTopBtn && (
                <motion.button
                  key="back-to-top"
                  type="button"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="উপরে ফিরে যাও"
                  title="উপরে ফিরে যাও"
                  className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F8DCC5]/70 bg-white/88 text-[#8B1538] shadow-[0_10px_26px_-8px_rgba(139,21,56,0.35)] backdrop-blur-lg transition-transform hover:scale-105 active:scale-95 sm:bottom-5 sm:left-5"
                >
                  <ArrowUp className="h-4 w-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </>
        )}

        {/* Persistent Floating Music Player (starts only after user interaction) */}
        {hasEntered && (
          <MusicPlayer
            autoStartSignal={autoStartSignal}
            shouldPlayOnUnlock={shouldPlayMusic}
          />
        )}
      </div>
    </MotionConfig>
  );
}
