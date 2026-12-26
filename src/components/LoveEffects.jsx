import { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

const LOVE_COLORS = ['#FF4D8D', '#C9184A', '#FF8CB8', '#F8DCC5', '#FFFFFF'];

/**
 * Global interactive love-style animation overlay.
 * Blooms delicate glowing hearts & champagne sparkles on every tap/click
 * and gentle trailing hearts while gliding a finger or mouse across the page.
 */
export default function LoveEffects() {
  const [particles, setParticles] = useState([]);
  const idRef = useRef(0);
  const lastTrailRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const addParticles = (newItems) => {
      setParticles((prev) => [...prev.slice(-36), ...newItems]);
      window.setTimeout(() => {
        const ids = new Set(newItems.map((p) => p.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1300);
    };

    const handlePointerDown = (e) => {
      const count = 6;
      const items = Array.from({ length: count }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.5;
        const dist = 36 + Math.random() * 44;
        return {
          id: ++idRef.current,
          x: e.clientX,
          y: e.clientY,
          dx: `${Math.round(Math.cos(angle) * dist)}px`,
          dy: `${Math.round(Math.sin(angle) * dist - 58)}px`,
          rot: `${Math.round((Math.random() - 0.5) * 44)}deg`,
          size: idx % 2 === 0 ? 15 + Math.round(Math.random() * 7) : 11 + Math.round(Math.random() * 5),
          dur: `${(0.95 + Math.random() * 0.35).toFixed(2)}s`,
          color: LOVE_COLORS[idx % LOVE_COLORS.length],
          kind: idx % 3 === 0 ? 'sparkle' : 'heart',
        };
      });
      addParticles(items);
    };

    const handlePointerMove = (e) => {
      const now = Date.now();
      if (now - lastTrailRef.current < 130) return;
      if (e.pointerType === 'mouse' && e.buttons === 0 && Math.random() > 0.45) {
        return;
      }
      lastTrailRef.current = now;
      const item = {
        id: ++idRef.current,
        x: e.clientX,
        y: e.clientY,
        dx: `${Math.round((Math.random() - 0.5) * 32)}px`,
        dy: `${Math.round(-45 - Math.random() * 35)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 32)}deg`,
        size: 10 + Math.round(Math.random() * 6),
        dur: '1.05s',
        color: LOVE_COLORS[idRef.current % LOVE_COLORS.length],
        kind: idRef.current % 4 === 0 ? 'sparkle' : 'heart',
      };
      addParticles([item]);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden select-none"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-love-pop fixed will-change-transform"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            '--dx': p.dx,
            '--dy': p.dy,
            '--rot': p.rot,
            '--dur': p.dur,
          }}
        >
          {p.kind === 'sparkle' ? (
            <Sparkles
              size={p.size}
              style={{
                color: p.color,
                filter: 'drop-shadow(0 0 8px rgba(248, 220, 197, 0.9))',
              }}
            />
          ) : (
            <Heart
              size={p.size}
              style={{
                color: p.color,
                fill: p.color,
                filter: 'drop-shadow(0 0 9px rgba(255, 77, 141, 0.72))',
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
