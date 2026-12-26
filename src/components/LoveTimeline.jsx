import { motion } from 'framer-motion';
import { Feather, Gift, Heart, Smile, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import FloatingHearts from './FloatingHearts';

const ICON_MAP = {
  sparkles: Sparkles,
  heart: Heart,
  smile: Smile,
  feather: Feather,
  gift: Gift,
};

export default function LoveTimeline() {
  const { timeline } = birthdayContent;

  return (
    <section
      id="timeline"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, #ffe5ee 0%, #fff0f3 50%, #ffe0e8 100%)',
      }}
    >
      <FloatingHearts
        variant="light"
        intensity="subtle"
        className="absolute inset-0 z-0"
      />
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="animate-love-aura pointer-events-none absolute top-1/3 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FF4D8D]/16 blur-3xl sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/20 bg-white/80 px-4 py-1 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
            <Heart className="h-3.5 w-3.5 fill-[#FF4D8D] text-[#FF4D8D]" />
            {timeline.eyebrow}
          </span>
          <h2 className="font-serif-bn text-romantic-gradient mb-3 text-3xl font-bold sm:text-4xl md:text-[2.6rem]">
            {timeline.heading}
          </h2>
          <p className="text-[0.98rem] text-[#6B253B] sm:text-lg">
            {timeline.subtitle}
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Glowing vertical connector line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-[3px] rounded-full md:left-1/2 md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,77,141,0.18) 0%, #ff4d8d 25%, #c9184a 65%, rgba(139,21,56,0.22) 100%)',
              boxShadow: '0 0 14px rgba(255, 77, 141, 0.38)',
            }}
          />

          <ol className="space-y-9 md:space-y-12">
            {timeline.entries.map((entry, idx) => {
              const Icon = ICON_MAP[entry.icon] || Heart;
              const isRight = idx % 2 === 1;

              return (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  className="relative flex items-start md:items-center"
                >
                  {/* Glowing Center Node */}
                  <div className="absolute top-3 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFF0F3] bg-gradient-to-br from-[#FF4D8D] to-[#8B1538] text-white shadow-[0_0_20px_rgba(255,77,141,0.5)] md:top-1/2 md:left-1/2 md:-translate-y-1/2">
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full pl-14 md:w-1/2 md:pl-0 ${
                      isRight ? 'md:ml-auto md:pl-11' : 'md:mr-auto md:pr-11 md:text-right'
                    }`}
                  >
                    <article className="glass-card relative rounded-[1.5rem] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                      <div
                        className={`mb-2.5 flex flex-wrap items-center gap-2 ${
                          isRight ? '' : 'md:justify-end'
                        }`}
                      >
                        <span className="inline-flex rounded-full bg-gradient-to-r from-[#FF4D8D]/15 to-[#C9184A]/15 px-3 py-0.5 text-xs font-semibold text-[#8B1538]">
                          {entry.chapter}
                        </span>
                        <span className="text-xs font-medium text-[#9D4A64]">
                          {entry.date}
                        </span>
                      </div>

                      <h3 className="font-serif-bn mb-2 text-lg font-bold text-[#6B1531] sm:text-xl">
                        {entry.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#5A1830] sm:text-[0.98rem]">
                        {entry.description}
                      </p>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
