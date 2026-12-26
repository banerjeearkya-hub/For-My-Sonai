import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Music2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import FloatingHearts from './FloatingHearts';
import { birthdayContent } from '../data/birthdayContent';

export default function WelcomeScreen({ onEnter }) {
  const { welcome } = birthdayContent;
  const [isOpening, setIsOpening] = useState(false);

  const fireHeartBurst = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.62 },
        colors: ['#FF4D8D', '#C9184A', '#F8DCC5', '#FFE0E8', '#FFFFFF'],
        scalar: 1.05,
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore if confetti cannot run
    }
  };

  const handleOpen = (withMusic = true) => {
    if (isOpening) return;
    setIsOpening(true);
    fireHeartBurst();
    window.setTimeout(() => {
      onEnter(withMusic);
    }, 620);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={isOpening ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen min-h-[100dvh] items-center justify-center overflow-y-auto px-4 py-10"
      style={{
        background:
          'radial-gradient(circle at 20% 18%, #ff4d8d 0%, #c9184a 32%, #8b1538 68%, #470a1f 100%)',
      }}
      aria-label="স্বাগতম পাতা"
    >
      {/* Ambient glowing radial orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8DCC5]/20 blur-3xl sm:h-[460px] sm:w-[460px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-4 h-72 w-72 rounded-full bg-[#FF4D8D]/25 blur-3xl"
      />

      {/* Floating hearts, petals & sparkles */}
      <FloatingHearts
        variant="dark"
        intensity="high"
        className="absolute inset-0 z-0"
      />

      {/* Delicate corner floral flourishes */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 h-20 w-20 text-[#F8DCC5]/30 sm:h-28 sm:w-28"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M8 70C8 35 35 8 70 8M18 46C32 42 42 32 46 18M24 62C42 58 58 42 62 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="70" cy="8" r="2.8" fill="currentColor" />
        <circle cx="8" cy="70" r="2.8" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 h-20 w-20 rotate-180 text-[#F8DCC5]/30 sm:h-28 sm:w-28"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M8 70C8 35 35 8 70 8M18 46C32 42 42 32 46 18M24 62C42 58 58 42 62 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="70" cy="8" r="2.8" fill="currentColor" />
        <circle cx="8" cy="70" r="2.8" fill="currentColor" />
      </svg>

      {/* Main Luxury Glass Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="glass-dark relative z-10 w-full max-w-xl rounded-[2rem] px-6 py-10 text-center sm:px-12 sm:py-14"
      >
        {/* Top Glowing Heart Emblem */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.7, type: 'spring' }}
          className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full border border-[#F8DCC5]/50"
          />
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full bg-gradient-to-br from-[#FF4D8D]/40 to-[#C9184A]/50 blur-md"
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#F8DCC5]/45 bg-white/12 shadow-lg">
            <Heart
              className="animate-heart-beat h-8 w-8 fill-[#FF4D8D] text-[#FFE0E8]"
              strokeWidth={1.6}
            />
          </div>
        </motion.div>

        {/* Small Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F8DCC5]/35 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#F8DCC5] sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{welcome.badge}</span>
        </motion.div>

        {/* Greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-serif-bn mb-4 text-[1.9rem] font-bold leading-snug tracking-tight sm:text-4xl md:text-[2.75rem]"
        >
          <span className="text-champagne-gradient">
            {welcome.greeting.replace(' ❤️', '')}
          </span>{' '}
          <span aria-hidden="true" className="inline-block">
            ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.7 }}
          className="mb-4 text-base font-medium text-[#FFE8EE] sm:text-xl"
        >
          {welcome.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-[#FFF0F3]/88 sm:text-base"
        >
          {welcome.description}
        </motion.p>

        {/* Main CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.7 }}
          className="flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={() => handleOpen(true)}
            className="btn-romantic shimmer-overlay w-full overflow-hidden px-7 py-3.5 text-base sm:w-auto sm:px-9 sm:text-lg"
          >
            <span>{welcome.buttonText}</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#F8DCC5]/85 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Music2 className="h-3.5 w-3.5" />
              {welcome.musicHint}
            </span>
            <span aria-hidden="true" className="opacity-40">
              •
            </span>
            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="underline decoration-[#F8DCC5]/45 underline-offset-4 transition-colors hover:text-white"
            >
              {welcome.skipMusicLabel}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
