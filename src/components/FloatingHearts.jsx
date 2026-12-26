import { useMemo } from 'react';
import { Heart } from 'lucide-react';

function seededValue(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * Ambient floating glowing hearts, drifting rose petals, and soft sparkles.
 * Uses deterministic positions so renders are stable and lightweight on mobile.
 */
export default function FloatingHearts({
  variant = 'light',
  intensity = 'normal',
  className = '',
}) {
  const isDark = variant === 'dark';

  const { hearts, petals, sparkles } = useMemo(() => {
    const heartCount = intensity === 'high' ? 14 : intensity === 'subtle' ? 6 : 10;
    const petalCount = intensity === 'high' ? 12 : intensity === 'subtle' ? 5 : 8;
    const sparkleCount = intensity === 'high' ? 18 : intensity === 'subtle' ? 8 : 12;

    const generatedHearts = Array.from({ length: heartCount }, (_, i) => {
      const r1 = seededValue(i + 1.1);
      const r2 = seededValue(i + 17.3);
      const r3 = seededValue(i + 31.7);
      const r4 = seededValue(i + 49.9);
      return {
        id: `heart-${i}`,
        left: `${(r1 * 92 + 4).toFixed(1)}%`,
        size: Math.round(r2 * 14 + 12),
        duration: `${(r3 * 10 + 14).toFixed(1)}s`,
        delay: `${-(r4 * 16).toFixed(1)}s`,
        sway: `${Math.round((r2 - 0.5) * 44)}px`,
        opacity: isDark ? (r3 * 0.28 + 0.22).toFixed(2) : (r3 * 0.22 + 0.16).toFixed(2),
      };
    });

    const generatedPetals = Array.from({ length: petalCount }, (_, i) => {
      const r1 = seededValue(i + 101.2);
      const r2 = seededValue(i + 129.4);
      const r3 = seededValue(i + 157.8);
      const r4 = seededValue(i + 183.6);
      return {
        id: `petal-${i}`,
        left: `${(r1 * 94 + 2).toFixed(1)}%`,
        width: Math.round(r2 * 8 + 10),
        height: Math.round(r2 * 6 + 13),
        duration: `${(r3 * 11 + 13).toFixed(1)}s`,
        delay: `${-(r4 * 18).toFixed(1)}s`,
        sway: `${Math.round((r1 - 0.5) * 70 + 18)}px`,
        soft: i % 2 === 0,
        opacity: isDark ? (r3 * 0.35 + 0.35).toFixed(2) : (r3 * 0.3 + 0.28).toFixed(2),
      };
    });

    const generatedSparkles = Array.from({ length: sparkleCount }, (_, i) => {
      const r1 = seededValue(i + 211.5);
      const r2 = seededValue(i + 239.7);
      const r3 = seededValue(i + 263.1);
      const r4 = seededValue(i + 291.3);
      return {
        id: `sparkle-${i}`,
        left: `${(r1 * 94 + 3).toFixed(1)}%`,
        top: `${(r2 * 90 + 5).toFixed(1)}%`,
        size: Math.round(r3 * 4 + 3),
        duration: `${(r4 * 3 + 2.4).toFixed(1)}s`,
        delay: `${(r1 * 3.5).toFixed(1)}s`,
      };
    });

    return {
      hearts: generatedHearts,
      petals: generatedPetals,
      sparkles: generatedSparkles,
    };
  }, [intensity, isDark]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {/* Glowing floating hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="animate-float-up absolute bottom-0 will-change-transform"
          style={{
            left: h.left,
            animationDuration: h.duration,
            animationDelay: h.delay,
            '--sway': h.sway,
            '--max-opacity': h.opacity,
          }}
        >
          <Heart
            size={h.size}
            className={
              isDark
                ? 'fill-[#FF7AA8] text-[#F8DCC5] drop-shadow-[0_0_10px_rgba(255,77,141,0.75)]'
                : 'fill-[#FF4D8D] text-[#C9184A] drop-shadow-[0_0_8px_rgba(255,77,141,0.35)]'
            }
            strokeWidth={1.5}
          />
        </span>
      ))}

      {/* Slowly drifting rose petals */}
      {petals.map((p) => (
        <span
          key={p.id}
          className={`animate-petal-fall absolute top-0 will-change-transform ${
            p.soft ? 'rose-petal-soft' : 'rose-petal'
          }`}
          style={{
            left: p.left,
            width: `${p.width}px`,
            height: `${p.height}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--sway': p.sway,
            '--max-opacity': p.opacity,
          }}
        />
      ))}

      {/* Subtle twinkling sparkles */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="animate-sparkle absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            background: isDark
              ? 'radial-gradient(circle, #FFF8EE 0%, #F8DCC5 55%, transparent 100%)'
              : 'radial-gradient(circle, #FFFFFF 0%, #FF8CB8 60%, transparent 100%)',
            boxShadow: isDark
              ? '0 0 12px rgba(248, 220, 197, 0.9)'
              : '0 0 10px rgba(255, 77, 141, 0.5)',
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
