import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Download, Heart, Smartphone, X } from 'lucide-react';
import FloatingHearts from './FloatingHearts';
import { birthdayContent } from '../data/birthdayContent';

export default function FinalScreen() {
  const { final } = birthdayContent;
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const checkStandalone = () => {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;
      setIsInstalled(Boolean(standalone));
    };
    checkStandalone();

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
        return;
      } catch {
        // Fall through to gentle guide
      }
    }
    setShowGuide(true);
  };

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

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8DCC5]/50 bg-white/12 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/22 active:scale-95"
          >
            <ArrowUp className="h-4 w-4" />
            <span>{final.backToTopLabel}</span>
          </button>

          {!isInstalled ? (
            <button
              type="button"
              onClick={handleInstallClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F8DCC5]/70 bg-gradient-to-r from-[#FF4D8D] to-[#C9184A] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_26px_-8px_rgba(255,77,141,0.6)] transition-all hover:scale-[1.03] active:scale-95"
            >
              <Download className="h-4 w-4" />
              <span>{final.installButton}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8DCC5]/45 bg-white/10 px-4 py-2 text-xs font-medium text-[#F8DCC5]">
              <Smartphone className="h-3.5 w-3.5" />
              <span>{final.installedNote}</span>
            </span>
          )}
        </div>

        {/* Tiny Footer Note */}
        <p className="mt-8 text-xs text-[#F8DCC5]/75 sm:text-sm">
          {final.footerNote}
        </p>
      </motion.div>

      {/* Post-Surprise Optional Bengali Save-to-Phone Modal */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGuide(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E0514]/82 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={final.installModalTitle}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[2rem] border border-[#F8DCC5]/60 bg-[#FFF8F6] p-6 text-left text-[#4A1025] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={final.closeModalLabel}
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFE0E8] text-[#8B1538] transition hover:bg-[#FFD0DD]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-3.5 pr-10">
                <img
                  src="./pwa-192x192.png"
                  alt="Sonai ❤️"
                  className="h-14 w-14 shrink-0 rounded-2xl border border-[#F8DCC5] shadow-md"
                />
                <div className="min-w-0">
                  <h3 className="font-serif-bn text-lg font-bold leading-snug text-[#8B1538] sm:text-xl">
                    {final.installModalTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#783349]">
                    {final.installModalSubtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-[#5A1830]">
                <div className="rounded-2xl border border-[#C9184A]/15 bg-[#FFF0F3] p-3.5">
                  <p className="mb-1 font-semibold text-[#8B1538]">
                    {final.androidLabel}
                  </p>
                  <p>{final.androidHint}</p>
                </div>

                <div className="rounded-2xl border border-[#C9184A]/15 bg-[#FFF0F3] p-3.5">
                  <p className="mb-1 font-semibold text-[#8B1538]">
                    {final.iosLabel}
                  </p>
                  <p>{final.iosHint}</p>
                </div>

                <p className="rounded-xl bg-[#F8DCC5]/35 px-3 py-2 text-xs text-[#6B1531]">
                  {final.whatsappHint}
                </p>
              </div>

              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="btn-romantic w-full text-sm sm:w-auto sm:px-8"
                >
                  {final.closeModalLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
