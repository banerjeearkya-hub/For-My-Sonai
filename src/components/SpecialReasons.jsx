import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import FloatingHearts from './FloatingHearts';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBengaliNumber = (num) =>
  String(num)
    .split('')
    .map((d) => BN_DIGITS[Number(d)] ?? d)
    .join('');

export default function SpecialReasons() {
  const { reasons } = birthdayContent;
  const [revealed, setRevealed] = useState(() => new Set());

  const toggleCard = (id) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const revealAll = () => {
    setRevealed(new Set(reasons.items.map((item) => item.id)));
  };

  const resetAll = () => {
    setRevealed(new Set());
  };

  const allOpened = revealed.size === reasons.items.length;

  return (
    <section
      id="reasons"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, #ffe0e8 0%, #fff4f6 52%, #ffe7ef 100%)',
      }}
    >
      <FloatingHearts
        variant="light"
        intensity="subtle"
        className="absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/20 bg-white/80 px-4 py-1 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
            {reasons.eyebrow}
          </span>
          <h2 className="font-serif-bn text-romantic-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-[2.55rem]">
            {reasons.heading}
          </h2>
          <p className="mb-6 text-[0.98rem] text-[#6B253B] sm:text-lg">
            {reasons.subtitle}
          </p>

          {/* Progress & Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
              <Heart className="h-3.5 w-3.5 fill-[#FF4D8D] text-[#FF4D8D]" />
              {reasons.progressLabel}: {toBengaliNumber(revealed.size)} /{' '}
              {toBengaliNumber(reasons.items.length)}
            </span>

            {!allOpened ? (
              <button
                type="button"
                onClick={revealAll}
                className="btn-soft text-xs sm:text-sm"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{reasons.revealAllLabel}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={resetAll}
                className="btn-soft text-xs sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{reasons.resetLabel}</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* 10 Interactive Flip Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.items.map((item, idx) => {
            const isOpen = revealed.has(item.id);
            const isLast = item.id === 10;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 5) * 0.06 }}
                className="perspective-1000 h-44 sm:h-48"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(item.id)}
                  aria-pressed={isOpen}
                  aria-label={`${item.numeral} — ${isOpen ? item.message : reasons.tapHint}`}
                  className="preserve-3d relative h-full w-full cursor-pointer rounded-[1.5rem] text-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2"
                  style={{
                    transform: isOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    transitionDuration: '0.6s',
                  }}
                >
                  {/* Front Side (Locked / Invitation) */}
                  <div
                    className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-[1.5rem] border p-5 shadow-[0_14px_34px_-14px_rgba(139,21,56,0.28)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(201,24,74,0.38)] ${
                      isLast
                        ? 'border-[#F8DCC5]/80 bg-gradient-to-br from-[#C9184A] via-[#A91642] to-[#8B1538] text-[#FFF0F3]'
                        : 'border-white/90 bg-gradient-to-br from-white via-[#FFF0F3] to-[#FFE0E8] text-[#8B1538]'
                    }`}
                  >
                    <span
                      className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-full shadow-sm ${
                        isLast
                          ? 'border border-[#F8DCC5]/60 bg-white/15'
                          : 'border border-[#C9184A]/15 bg-white'
                      }`}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isLast
                            ? 'fill-[#F8DCC5] text-[#FFF0F3]'
                            : 'fill-[#FF4D8D]/25 text-[#C9184A]'
                        }`}
                      />
                    </span>
                    <span
                      className={`font-serif-bn text-2xl font-bold ${
                        isLast ? 'text-[#F8DCC5]' : 'text-[#8B1538]'
                      }`}
                    >
                      {item.numeral}
                    </span>
                    <span
                      className={`mt-1.5 text-xs font-medium ${
                        isLast ? 'text-[#FFE0E8]' : 'text-[#9D4A64]'
                      }`}
                    >
                      {reasons.tapHint}
                    </span>
                  </div>

                  {/* Back Side (Revealed Romantic Reason) */}
                  <div
                    className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-[1.5rem] border border-[#F8DCC5]/60 p-4 text-[#FFF0F3] shadow-[0_18px_40px_-12px_rgba(139,21,56,0.42)]"
                    style={{
                      background: isLast
                        ? 'linear-gradient(145deg, #8b1538 0%, #5c0c26 100%)'
                        : 'linear-gradient(145deg, #ff4d8d 0%, #c9184a 55%, #8b1538 100%)',
                    }}
                  >
                    <Heart className="mb-2 h-4 w-4 fill-[#F8DCC5] text-[#F8DCC5]" />
                    <p className="font-serif-bn text-[0.96rem] font-medium leading-relaxed text-white sm:text-[1rem]">
                      {item.message}
                    </p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
