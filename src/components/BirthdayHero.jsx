import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Flame, Heart, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import FloatingHearts from './FloatingHearts';
import { birthdayContent } from '../data/birthdayContent';

const CANDLES = [
  { id: 1, x: 26, height: 34, delay: 0 },
  { id: 2, x: 42, height: 42, delay: 0.2 },
  { id: 3, x: 58, height: 42, delay: 0.35 },
  { id: 4, x: 74, height: 34, delay: 0.15 },
];

export default function BirthdayHero() {
  const { hero } = birthdayContent;
  const [candlesLit, setCandlesLit] = useState(true);
  const [showWish, setShowWish] = useState(false);

  const triggerCelebration = () => {
    const colors = ['#FF4D8D', '#C9184A', '#F8DCC5', '#FFE0E8', '#FFFFFF', '#FFD166'];
    try {
      confetti({
        particleCount: 95,
        spread: 95,
        origin: { y: 0.58 },
        colors,
        disableForReducedMotion: true,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 70,
          origin: { x: 0.08, y: 0.68 },
          colors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 70,
          origin: { x: 0.92, y: 0.68 },
          colors,
          disableForReducedMotion: true,
        });
      }, 220);
    } catch {
      // Ignore if confetti unavailable
    }
  };

  const handleCakeClick = () => {
    if (!candlesLit) {
      triggerCelebration();
      return;
    }
    setCandlesLit(false);
    setShowWish(true);
    triggerCelebration();
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setShowWish(false);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden px-4 pt-24 pb-20 sm:px-6 sm:pt-28"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, #ffe0e8 0%, #fff0f3 48%, #ffd8e4 100%)',
      }}
    >
      {/* Ambient soft glowing orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#FF4D8D]/18 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-64 w-64 rounded-full bg-[#F8DCC5]/45 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Ambient floating hearts & petals */}
      <FloatingHearts
        variant="light"
        intensity="normal"
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9184A]/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#8B1538] shadow-sm backdrop-blur-md sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
          <span>{hero.eyebrow}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-bn mb-4 text-[2rem] font-bold leading-snug sm:text-5xl md:text-[3.4rem]"
        >
          <span className="text-romantic-gradient">
            {hero.heading.replace(' ❤️', '')}
          </span>{' '}
          <span aria-hidden="true" className="inline-block">
            ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.7 }}
          className="font-serif-bn mb-8 max-w-2xl text-lg font-medium text-[#8B1538] sm:text-2xl"
        >
          {hero.subtitle}
        </motion.p>

        {/* Interactive Luxury Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative mb-8 w-full max-w-md rounded-[2rem] px-5 pt-10 pb-7 sm:px-8 sm:pt-12 sm:pb-8"
        >
          {/* Decorative top corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-[#FF4D8D]/20 blur-2xl"
          />

          <button
            type="button"
            onClick={handleCakeClick}
            aria-label={candlesLit ? hero.cakePrompt : hero.cakeWishMessage}
            className="group relative mx-auto block w-full max-w-[260px] cursor-pointer rounded-2xl bg-transparent pt-10 pb-2 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            {/* Ambient warm candle halo */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-1/2 h-28 w-52 -translate-x-1/2 rounded-full transition-opacity duration-700 ${
                candlesLit ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 210, 125, 0.48) 0%, rgba(255, 77, 141, 0.14) 55%, transparent 75%)',
              }}
            />

            {/* Candles Row */}
            <div className="relative mx-auto h-16 w-[210px]">
              {CANDLES.map((c) => (
                <div
                  key={c.id}
                  className="absolute bottom-0 -translate-x-1/2"
                  style={{ left: `${c.x}%` }}
                >
                  {/* Flame or rising smoke */}
                  {candlesLit ? (
                    <span
                      className="animate-flame absolute left-1/2 -top-7 block h-7 w-4 rounded-full"
                      style={{
                        animationDelay: `${c.delay}s`,
                        background:
                          'radial-gradient(ellipse at 50% 72%, #FFFFFF 0%, #FFE07D 32%, #FF8A3D 68%, rgba(255,77,141,0) 100%)',
                        filter: 'drop-shadow(0 0 10px rgba(255, 180, 70, 0.9))',
                      }}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="animate-smoke absolute left-1/2 -top-5 block h-5 w-5 rounded-full bg-white/75 blur-[3px]"
                      style={{ animationDelay: `${c.delay * 0.6}s` }}
                    />
                  )}

                  {/* Wick */}
                  <span className="mx-auto block h-2.5 w-[2px] rounded-full bg-[#4A1025]" />

                  {/* Luxury striped champagne/rose candle body */}
                  <div
                    className="relative w-3.5 overflow-hidden rounded-t-sm rounded-b-[2px] border border-[#F8DCC5]/80 shadow-sm"
                    style={{
                      height: `${c.height}px`,
                      background:
                        'repeating-linear-gradient(-35deg, #FFF0F3 0px, #FFF0F3 5px, #FF4D8D 5px, #FF4D8D 9px)',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Top Cake Tier */}
            <div className="relative z-10 mx-auto h-14 w-[166px] rounded-t-2xl border border-white/80 bg-gradient-to-b from-[#FF8CB8] via-[#FF5E99] to-[#C9184A] shadow-md">
              {/* Cream Drip Frosting */}
              <div className="absolute inset-x-0 top-0 h-5 rounded-t-2xl bg-gradient-to-b from-[#FFFFFF] to-[#FFF0F3]" />
              <svg
                aria-hidden="true"
                className="absolute inset-x-0 top-3.5 h-5 w-full text-[#FFF0F3]"
                viewBox="0 0 166 20"
                preserveAspectRatio="none"
                fill="currentColor"
              >
                <path d="M0 0 H166 V6 C158 14 148 14 142 6 C135 16 122 18 115 6 C108 13 96 13 90 6 C82 19 68 18 62 6 C54 14 42 13 35 6 C26 17 14 16 8 6 L0 6 Z" />
              </svg>
              {/* Tiny pearl beads */}
              <div className="absolute inset-x-3 bottom-1.5 flex justify-between">
                {[0, 1, 2, 3, 4, 5, 6].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 rounded-full bg-[#F8DCC5] shadow-sm"
                  />
                ))}
              </div>
            </div>

            {/* Bottom Cake Tier */}
            <div className="relative z-10 mx-auto -mt-1 h-[68px] w-[224px] rounded-t-2xl rounded-b-lg border border-white/80 bg-gradient-to-b from-[#C9184A] via-[#A91642] to-[#8B1538] shadow-lg">
              {/* Frosting Crown */}
              <div className="absolute inset-x-0 top-0 h-5 rounded-t-2xl bg-gradient-to-b from-[#FFF8F5] to-[#FFE0E8]" />
              <svg
                aria-hidden="true"
                className="absolute inset-x-0 top-3.5 h-5 w-full text-[#FFE0E8]"
                viewBox="0 0 224 20"
                preserveAspectRatio="none"
                fill="currentColor"
              >
                <path d="M0 0 H224 V5 C214 15 202 15 194 6 C185 18 168 18 158 6 C148 15 135 14 126 6 C116 19 98 18 89 6 C78 14 64 14 55 6 C44 17 28 16 20 6 C12 13 4 12 0 6 Z" />
              </svg>
              {/* Heart Medallion */}
              <div className="absolute top-1/2 left-1/2 mt-1 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F8DCC5]/70 bg-[#FF4D8D]/40 shadow-inner">
                <Heart className="h-4 w-4 fill-[#F8DCC5] text-[#FFF0F3]" />
              </div>
              {/* Champagne ribbon bottom */}
              <div className="absolute inset-x-0 bottom-0 h-2.5 rounded-b-lg bg-gradient-to-r from-[#F8DCC5] via-[#FFF0F3] to-[#F8DCC5]" />
            </div>

            {/* Luxury Porcelain Cake Stand */}
            <div className="relative z-0 mx-auto -mt-0.5 h-4 w-[252px] rounded-full bg-gradient-to-b from-white via-[#F8DCC5] to-[#E6BCA0] shadow-[0_10px_22px_-6px_rgba(139,21,56,0.3)]" />
            <div className="mx-auto h-3.5 w-20 rounded-b-xl bg-gradient-to-b from-[#E6BCA0] to-[#F8DCC5]/90" />
            <div className="mx-auto h-2 w-32 rounded-full bg-gradient-to-r from-[#E6BCA0] via-[#FFF8F0] to-[#E6BCA0] shadow-md" />
          </button>

          {/* Interactive prompt / Wish Revealed Message */}
          <div className="mt-4 min-h-[72px]">
            <AnimatePresence mode="wait">
              {!showWish ? (
                <motion.button
                  key="prompt"
                  type="button"
                  onClick={handleCakeClick}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9184A]/20 bg-white/85 px-4 py-2 text-xs font-medium text-[#8B1538] shadow-sm transition-colors hover:bg-white sm:text-sm"
                >
                  <Flame className="h-4 w-4 shrink-0 text-[#FF4D8D]" />
                  <span>{hero.cakePrompt}</span>
                </motion.button>
              ) : (
                <motion.div
                  key="wish"
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <p className="font-serif-bn rounded-2xl border border-[#FF4D8D]/25 bg-gradient-to-r from-[#FFF0F3] via-white to-[#FFF0F3] px-4 py-3 text-base font-semibold text-[#8B1538] shadow-sm sm:text-lg">
                    {hero.cakeWishMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleRelight}
                    className="btn-soft text-xs sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{hero.relightButton}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Heartfelt Birthday Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.75 }}
          className="glass-card mx-auto mb-10 max-w-2xl space-y-4 rounded-[1.75rem] px-6 py-7 text-[0.98rem] text-[#4A1025] sm:px-10 sm:py-9 sm:text-lg"
        >
          {hero.messages.map((line, index) => (
            <p
              key={index}
              className={
                index === hero.messages.length - 1
                  ? 'font-serif-bn pt-1 font-semibold text-[#8B1538]'
                  : 'text-[#5A1830]'
              }
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Scroll Down Cue */}
        <motion.a
          href="#gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="animate-gentle-bob inline-flex flex-col items-center gap-1.5 text-xs font-medium text-[#8B1538]/85 transition-colors hover:text-[#C9184A] sm:text-sm"
        >
          <span>{hero.scrollCue}</span>
          <ChevronDown className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
}
