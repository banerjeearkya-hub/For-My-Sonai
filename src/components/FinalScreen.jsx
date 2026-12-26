import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import FloatingHearts from './FloatingHearts';
import { birthdayContent } from '../data/birthdayContent';

export default function FinalScreen() {
  const { final } = birthdayContent;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="final"
      className="relative flex min-h-[92vh] min-h-[92dvh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-28 text-center text-[#FFF0F3] sm:px-6 sm:pb-24"
      style={{
        background:
          'radial-gradient(circle at 50% 24%, #ff4d8d 0%, #c9184a 32%, #8b1538 66%, #3f081b 100%)',
      }}
    >
      {/* Glowing backdrop halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8DCC5]/18 blur-3xl sm:h-[520px] sm:w-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#FF4D8D]/20 blur-3xl"
      />

      <FloatingHearts
        variant="dark"
        intensity="high"
        className="absolute inset-0 z-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="glass-dark relative z-10 mx-auto w-full max-w-2xl rounded-[2.25rem] px-6 py-12 sm:px-12 sm:py-16"
      >
        {/* Poetic Quote */}
        <p className="font-serif-bn text-champagne-gradient mb-6 text-2xl font-bold leading-snug sm:text-4xl">
          <span className="block">{final.quoteLine1}</span>
          <span className="mt-1 block">{final.quoteLine2}</span>
        </p>

        {/* Subtle Divider */}
        <div
          aria-hidden="true"
          className="mx-auto mb-6 flex max-w-[180px] items-center justify-center gap-3"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#F8DCC5]/65" />
          <Heart className="h-3.5 w-3.5 fill-[#F8DCC5] text-[#F8DCC5]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#F8DCC5]/65" />
        </div>

        {/* Main Birthday Greeting */}
        <h2 className="font-serif-bn mb-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
          {final.greeting}
        </h2>

        {/* Warm Wish */}
        <p className="mx-auto mb-8 max-w-lg text-base leading-relaxed text-[#FFE8EE]/92 sm:text-lg">
          {final.wish}
        </p>

        {/* Signature */}
        <div className="mb-9">
          <p className="font-serif-bn text-lg text-[#F8DCC5] sm:text-xl">
            {final.signatureIntro}
          </p>
          <p className="font-serif-bn mt-1 text-3xl font-bold text-white sm:text-4xl">
            {final.signatureLine}
          </p>
        </div>

        {/* Animated Beating Heart Centerpiece */}
        <div className="relative mx-auto mb-9 flex h-24 w-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full border border-[#F8DCC5]/45"
          />
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-2 rounded-full border border-[#FF8CB8]/45"
            style={{ animationDelay: '0.9s' }}
          />
          <Heart
            className="animate-heart-beat h-14 w-14 fill-[#FF4D8D] text-[#FFE0E8]"
            strokeWidth={1.5}
          />
        </div>

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8DCC5]/50 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/22 active:scale-95"
        >
          <ArrowUp className="h-4 w-4" />
          <span>{final.backToTopLabel}</span>
        </button>

        {/* Tiny Footer Note */}
        <p className="mt-8 text-xs text-[#F8DCC5]/75 sm:text-sm">
          {final.footerNote}
        </p>
      </motion.div>
    </footer>
  );
}
