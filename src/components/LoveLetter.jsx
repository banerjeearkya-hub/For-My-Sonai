import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import FloatingHearts from './FloatingHearts';
import { birthdayContent } from '../data/birthdayContent';

export default function LoveLetter() {
  const { letter } = birthdayContent;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #fff5f7 0%, #ffe3ec 55%, #f9cddb 100%)',
      }}
    >
      <FloatingHearts
        variant="light"
        intensity="subtle"
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/20 bg-white/85 px-4 py-1 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
            {letter.eyebrow}
          </span>
          <h2 className="font-serif-bn mb-3 text-3xl font-bold sm:text-4xl md:text-[2.6rem]">
            <span className="text-romantic-gradient">
              {letter.heading.replace(' 💌', '')}
            </span>{' '}
            <span aria-hidden="true" className="inline-block">
              💌
            </span>
          </h2>
          <p className="text-[0.98rem] text-[#6B253B] sm:text-lg">
            {letter.subtitle}
          </p>
        </motion.div>

        {/* Animated Envelope / Revealed Letter */}
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -26, scale: 0.94 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center"
              >
                {/* Realistic Luxury Pink Envelope */}
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label={letter.buttonText}
                  className="group relative mx-auto mb-8 w-full max-w-[380px] cursor-pointer rounded-2xl bg-transparent transition-transform duration-300 hover:-translate-y-1.5 active:scale-[0.98]"
                >
                  {/* Soft ambient glow beneath envelope */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[#FF4D8D]/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div
                    className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#F8DCC5]/85 shadow-[0_26px_55px_-16px_rgba(139,21,56,0.38)]"
                    style={{
                      background:
                        'linear-gradient(155deg, #ffd1df 0%, #ffb3ca 50%, #f594b4 100%)',
                    }}
                  >
                    {/* Inner stationery peeking hint */}
                    <div className="absolute inset-x-5 top-3 h-10 rounded-t-lg bg-[#FFF8F2]/90 shadow-inner" />

                    {/* Left & Right Envelope Folds */}
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full"
                      viewBox="0 0 380 261"
                      preserveAspectRatio="none"
                    >
                      <polygon
                        points="0,0 190,145 0,261"
                        fill="rgba(255, 224, 232, 0.58)"
                      />
                      <polygon
                        points="380,0 190,145 380,261"
                        fill="rgba(201, 24, 74, 0.16)"
                      />
                      <polygon
                        points="0,261 190,128 380,261"
                        fill="rgba(255, 240, 243, 0.72)"
                      />
                      {/* Delicate fold borders */}
                      <polyline
                        points="0,261 190,128 380,261"
                        fill="none"
                        stroke="rgba(139, 21, 56, 0.14)"
                        strokeWidth="1.5"
                      />
                    </svg>

                    {/* Top Triangular Flap */}
                    <svg
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[62%] w-full origin-top transition-transform duration-500 ease-out group-hover:-rotate-x-12"
                      viewBox="0 0 380 162"
                      preserveAspectRatio="none"
                    >
                      <polygon
                        points="0,0 380,0 190,154"
                        fill="url(#flapGrad)"
                      />
                      <polyline
                        points="0,0 190,154 380,0"
                        fill="none"
                        stroke="rgba(248, 220, 197, 0.9)"
                        strokeWidth="2"
                      />
                      <defs>
                        <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ff7aa8" />
                          <stop offset="100%" stopColor="#e8497d" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Wax Heart Seal */}
                    <div className="absolute top-[52%] left-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F8DCC5]/85 shadow-[0_10px_24px_rgba(74,10,32,0.45)] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 25%, #e33d6e 0%, #8b1538 72%, #590a22 100%)',
                      }}
                    >
                      <Heart
                        className="animate-heart-beat h-7 w-7 fill-[#F8DCC5] text-[#FFF0F3]"
                        strokeWidth={1.5}
                      />
                    </div>

                    {/* Envelope Label */}
                    <div className="absolute inset-x-4 bottom-3.5 z-10 flex items-center justify-between text-[11px] font-semibold text-[#6B1531] sm:text-xs">
                      <span className="rounded-full bg-white/70 px-2.5 py-0.5 backdrop-blur-sm">
                        {letter.envelopeTo}
                      </span>
                      <span className="rounded-full bg-white/70 px-2.5 py-0.5 backdrop-blur-sm">
                        {letter.envelopeFrom}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="btn-romantic shimmer-overlay overflow-hidden text-base sm:text-lg"
                >
                  <Mail className="h-5 w-5" />
                  <span>{letter.buttonText}</span>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="stationery-paper relative w-full rounded-[1.75rem] border border-[#F8DCC5] px-6 py-9 sm:px-12 sm:py-12"
              >
                {/* Wax seal header stamp */}
                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#F8DCC5] bg-gradient-to-br from-[#C9184A] to-[#8B1538] text-white shadow-md">
                  <MailOpen className="h-5 w-5" />
                </div>

                {/* Salutation */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  className="font-serif-bn mb-6 text-2xl font-bold text-[#8B1538] sm:text-3xl"
                >
                  {letter.salutation}
                </motion.p>

                {/* Letter Paragraphs */}
                <div className="font-serif-bn space-y-5 text-[1.03rem] leading-[1.95] text-[#4A1025] sm:text-[1.14rem]">
                  {letter.paragraphs.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.25 + idx * 0.12,
                        duration: 0.6,
                        ease: 'easeOut',
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.25 + letter.paragraphs.length * 0.12,
                    duration: 0.65,
                  }}
                  className="mt-9 border-t border-[#C9184A]/15 pt-6 text-right"
                >
                  <p className="font-serif-bn text-lg font-medium text-[#6B1531] sm:text-xl">
                    {letter.signatureIntro}
                  </p>
                  <p className="font-serif-bn mt-1 text-2xl font-bold text-[#8B1538] sm:text-3xl">
                    {letter.signatureLine}
                  </p>
                </motion.div>

                {/* Fold Back Button */}
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="btn-soft text-xs sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{letter.closeButtonText}</span>
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
