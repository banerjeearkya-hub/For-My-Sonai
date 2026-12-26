import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { birthdayContent } from '../data/birthdayContent';
import FloatingHearts from './FloatingHearts';

export default function GiftSurprise() {
  const { gift } = birthdayContent;
  const [isOpened, setIsOpened] = useState(false);

  const fireGiftCelebration = () => {
    const colors = ['#FF4D8D', '#C9184A', '#F8DCC5', '#FFE0E8', '#FFFFFF', '#FFD166'];
    try {
      confetti({
        particleCount: 110,
        spread: 100,
        origin: { y: 0.6 },
        colors,
        disableForReducedMotion: true,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 75,
          origin: { x: 0.25, y: 0.65 },
          colors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 60,
          spread: 75,
          origin: { x: 0.75, y: 0.65 },
          colors,
          disableForReducedMotion: true,
        });
      }, 240);
    } catch {
      // Ignore confetti errors
    }
  };

  const handleOpenGift = () => {
    setIsOpened(true);
    fireGiftCelebration();
  };

  return (
    <section
      id="gift"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
      style={{
        background:
          'linear-gradient(180deg, #f9cddb 0%, #fff0f3 42%, #ffe0e8 100%)',
      }}
    >
      <FloatingHearts
        variant="light"
        intensity="normal"
        className="absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/20 bg-white/85 px-4 py-1 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
            <Gift className="h-3.5 w-3.5 text-[#FF4D8D]" />
            {gift.eyebrow}
          </span>
          <h2 className="font-serif-bn mb-3 text-3xl font-bold sm:text-4xl md:text-[2.5rem]">
            <span className="text-romantic-gradient">
              {gift.heading.replace(' 🎁', '')}
            </span>{' '}
            <span aria-hidden="true" className="inline-block">
              🎁
            </span>
          </h2>
          <p className="text-[0.98rem] text-[#6B253B] sm:text-lg">
            {gift.subtitle}
          </p>
        </motion.div>

        {/* Luxury Interactive Gift Box */}
        <div className="glass-card relative mx-auto max-w-xl rounded-[2rem] px-6 py-12 sm:px-10 sm:py-14">
          {/* Animated Gift Box Visual */}
          <button
            type="button"
            onClick={handleOpenGift}
            aria-label={isOpened ? gift.openedButtonText : gift.buttonText}
            className="group relative mx-auto mb-8 block h-44 w-44 cursor-pointer bg-transparent focus-visible:rounded-2xl sm:h-48 sm:w-48"
          >
            {/* Ambient glow behind gift */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-full blur-2xl transition-all duration-700 ${
                isOpened
                  ? 'scale-150 bg-[#FF4D8D]/35'
                  : 'animate-gentle-bob bg-[#FF4D8D]/25'
              }`}
            />

            {/* Floating light heart rising from open box */}
            <AnimatePresence>
              {isOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.4 }}
                  animate={{ opacity: 1, y: -34, scale: 1.08 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute top-4 left-1/2 z-20 -translate-x-1/2"
                >
                  <Heart className="animate-heart-beat h-14 w-14 fill-[#FF4D8D] text-[#FFE0E8] drop-shadow-[0_0_20px_rgba(255,77,141,0.85)]" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Gift Lid + Bow */}
            <motion.div
              animate={
                isOpened
                  ? { y: -48, rotate: -18, x: -12, opacity: 0.92 }
                  : { y: 0, rotate: 0, x: 0, opacity: 1 }
              }
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}
              className="relative z-10 mx-auto mt-10 w-[86%]"
            >
              {/* Satin Bow */}
              <div className="absolute -top-7 left-1/2 flex -translate-x-1/2 items-end justify-center">
                <span className="h-7 w-9 -rotate-[22deg] rounded-full border-4 border-[#F8DCC5] bg-[#FF4D8D]/85 shadow-sm" />
                <span className="-ml-2 h-7 w-9 rotate-[22deg] rounded-full border-4 border-[#F8DCC5] bg-[#FF4D8D]/85 shadow-sm" />
                <span className="absolute bottom-0 h-4 w-4 rounded-full border-2 border-[#FFF8F0] bg-[#C9184A] shadow-sm" />
              </div>

              {/* Lid Box */}
              <div className="relative h-9 w-full overflow-hidden rounded-lg border border-[#F8DCC5]/80 bg-gradient-to-b from-[#FF5C96] to-[#C9184A] shadow-lg">
                <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#E8BF9E] via-[#FFF1E3] to-[#E8BF9E]" />
              </div>
            </motion.div>

            {/* Gift Base */}
            <div className="relative z-0 mx-auto -mt-1 h-24 w-[78%] overflow-hidden rounded-b-xl border border-[#F8DCC5]/60 bg-gradient-to-b from-[#C9184A] via-[#A4143E] to-[#8B1538] shadow-[0_18px_36px_-10px_rgba(139,21,56,0.45)] sm:h-28">
              {/* Vertical Champagne Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#E8BF9E] via-[#FFF1E3] to-[#E8BF9E]" />
              {/* Horizontal Champagne Ribbon */}
              <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#FFF1E3] via-[#F8DCC5] to-[#DFB290]" />
              {/* Shimmer */}
              <div
                aria-hidden="true"
                className="shimmer-overlay absolute inset-0"
              />
            </div>
          </button>

          {/* Revealed Message */}
          <AnimatePresence mode="wait">
            {isOpened && (
              <motion.div
                key="gift-message"
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 rounded-2xl border border-[#FF4D8D]/25 bg-gradient-to-br from-white via-[#FFF5F7] to-[#FFE0E8]/70 px-5 py-6 shadow-sm sm:px-8"
              >
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#C9184A]/10 px-3.5 py-1 text-xs font-semibold text-[#8B1538]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
                  {gift.revealBadge}
                </span>
                <div className="font-serif-bn space-y-3 text-base font-medium leading-relaxed text-[#6B1531] sm:text-xl">
                  {gift.messages.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA Button */}
          <button
            type="button"
            onClick={handleOpenGift}
            className="btn-romantic shimmer-overlay overflow-hidden text-base sm:text-lg"
          >
            {isOpened ? (
              <Sparkles className="h-5 w-5" />
            ) : (
              <Gift className="h-5 w-5" />
            )}
            <span>{isOpened ? gift.openedButtonText : gift.buttonText}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
