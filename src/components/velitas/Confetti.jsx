import React, { useMemo } from 'react';

/**
 * Velitas Confetti — a one-shot festive burst that reads the active theme's
 * --t-confetti-* colors. Decorative only (aria-hidden). Respects
 * prefers-reduced-motion: when reduced, pieces render statically scattered.
 *
 * Render inside a positioned (relative) container; it fills that container.
 */
export function Confetti({ count = 36, originY = 18, play = true, seed = 1 }) {
  const pieces = useMemo(() => {
    const rng = mulberry32(seed * 1000 + count);
    const shapes = ['rect', 'circle', 'tri'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: `var(--t-confetti-${(i % 4) + 1})`,
      left: rng() * 100,
      size: 7 + rng() * 9,
      shape: shapes[i % shapes.length],
      delay: rng() * 0.35,
      duration: 1 + rng() * 0.9,
      drift: (rng() - 0.5) * 120,
      rotate: rng() * 720 - 360,
      spread: (rng() - 0.5) * 60,
    }));
  }, [count, seed]);

  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 5 }}
    >
      <style>{confettiKeyframes}</style>
      {pieces.map((p) => {
        const radius = p.shape === 'circle' ? '50%' : p.shape === 'rect' ? '2px' : '0';
        const clip = p.shape === 'tri' ? 'polygon(50% 0, 100% 100%, 0 100%)' : 'none';
        return (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              top: `${originY}%`,
              left: `calc(${p.left}% + ${p.spread}px)`,
              width: p.size,
              height: p.shape === 'rect' ? p.size * 0.5 : p.size,
              background: p.color,
              borderRadius: radius,
              clipPath: clip,
              opacity: play ? 0 : 0.9,
              transformOrigin: 'center',
              animation: play
                ? `vel-confetti-fall ${p.duration}s var(--ease-out) ${p.delay}s both`
                : 'none',
              ['--drift']: `${p.drift}px`,
              ['--rot']: `${p.rotate}deg`,
            }}
          />
        );
      })}
    </div>
  );
}

const confettiKeyframes = `
@keyframes vel-confetti-fall {
  0%   { opacity: 0; transform: translate(0, -10px) rotate(0deg) scale(0.6); }
  12%  { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--drift), 320px) rotate(var(--rot)) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  [aria-hidden="true"] [style*="vel-confetti-fall"] { animation: none !important; opacity: 0.85 !important; }
}
`;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
