import React, { useEffect, useState } from 'react';
import { Confetti } from './Confetti.jsx';

/**
 * Velitas GreetingCard — the final felicitación. Applies the theme scope,
 * paints the themed background + decoration, animates the hero name in, and
 * fires a one-shot confetti burst. Respects prefers-reduced-motion.
 *
 * Self-contained: wrap nothing around it; it provides its own themed surface.
 */
export function GreetingCard({
  theme = 'floral',
  name = 'tu nombre aquí',
  message = '',
  date = '',
  fromName = '',
  eyebrow = '¡Feliz cumpleaños!',
  celebrate = true,
  fullBleed = false,
  style = {},
}) {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`theme-${theme}`}
      data-vel-theme={theme}
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        minHeight: fullBleed ? '100%' : '560px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-7) var(--space-5) var(--space-6)',
        boxSizing: 'border-box',
        borderRadius: fullBleed ? 0 : 'var(--radius-2xl)',
        color: 'var(--t-ink-invert)',
        backgroundColor: 'var(--t-bg)',
        backgroundImage: 'var(--t-bg-image), linear-gradient(165deg, var(--t-bg), var(--t-bg-2))',
        ...style,
      }}
    >
      <style>{ornamentCss}</style>

      {/* Theme decoration layer (original CSS ornaments, aria-hidden) */}
      <ThemeDecor theme={theme} />

      {/* Confetti burst */}
      <Confetti play={celebrate} count={42} seed={theme.length + 2} />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 6,
          maxWidth: 'var(--container-card)',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-4)',
          opacity: entered ? 1 : 0,
          transform: entered ? 'none' : 'translateY(14px)',
          transition: 'opacity var(--dur-slow) var(--ease-out), transform var(--dur-slow) var(--ease-out)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-semibold)',
            textTransform: 'uppercase',
            letterSpacing: 'var(--t-eyebrow-tracking)',
            color: 'var(--t-accent)',
          }}
        >
          {eyebrow}
        </span>

        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--t-display)',
            fontSize: 'var(--text-hero)',
            fontWeight: 600,
            lineHeight: 'var(--leading-tight)',
            color: 'var(--t-ink-invert)',
            textShadow: '0 0 36px var(--t-glow)',
            textWrap: 'balance',
            transform: entered ? 'scale(1)' : 'scale(0.92)',
            transition: 'transform var(--dur-celebrate) var(--ease-spring)',
          }}
        >
          {name}
        </h1>

        {date && (
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-semibold)',
              color: 'var(--t-ink-invert)',
              background: 'color-mix(in srgb, var(--t-accent) 22%, transparent)',
              border: '1px solid color-mix(in srgb, var(--t-accent) 55%, transparent)',
              padding: '5px 14px',
              borderRadius: 'var(--radius-pill)',
              whiteSpace: 'nowrap',
            }}
          >
            {date}
          </span>
        )}

        {message && (
          <p
            style={{
              margin: 'var(--space-2) 0 0',
              maxWidth: '34ch',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-lg)',
              lineHeight: 'var(--leading-relaxed)',
              color: 'color-mix(in srgb, var(--t-ink-invert) 88%, transparent)',
              textWrap: 'pretty',
            }}
          >
            {message}
          </p>
        )}

        {fromName && (
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-md)', fontStyle: 'italic', color: 'var(--t-accent)' }}>
            — {fromName}
          </span>
        )}
      </div>

      {/* Footer */}
      <span
        style={{
          position: 'relative',
          zIndex: 6,
          marginTop: 'var(--space-6)',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-2xs)',
          letterSpacing: 'var(--tracking-wide)',
          textTransform: 'uppercase',
          color: 'color-mix(in srgb, var(--t-ink-invert) 55%, transparent)',
        }}
      >
        hecho con <strong style={{ fontWeight: 'var(--weight-bold)', color: 'var(--t-accent)' }}>Velitas</strong>
      </span>
    </div>
  );
}

/* ---- Theme-specific decorative ornaments (original CSS art) ---- */
function ThemeDecor({ theme }) {
  if (theme === 'space') {
    return (
      <div aria-hidden="true" className="vel-decor" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        {Array.from({ length: 40 }).map((_, i) => {
          const r = pseudo(i);
          return (
            <span key={i} className="vel-star" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 1 + r(3) * 2.5, height: 1 + r(3) * 2.5,
              animationDelay: `${r(4) * 3}s`,
            }} />
          );
        })}
      </div>
    );
  }
  if (theme === 'pirate') {
    return (
      <div aria-hidden="true" className="vel-decor" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <span className="vel-compass" />
        <span className="vel-route" />
      </div>
    );
  }
  // floral
  return (
    <div aria-hidden="true" className="vel-decor" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
      {Array.from({ length: 7 }).map((_, i) => {
        const r = pseudo(i + 9);
        return (
          <span key={i} className="vel-petal" style={{
            left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
            width: 26 + r(3) * 34, height: 26 + r(3) * 34,
            background: `var(--t-confetti-${(i % 4) + 1})`,
            animationDelay: `${r(4) * 4}s`,
          }} />
        );
      })}
    </div>
  );
}

function pseudo(seed) {
  return (n) => {
    const x = Math.sin(seed * 99 + n * 37.7) * 10000;
    return x - Math.floor(x);
  };
}

const ornamentCss = `
.vel-star { position:absolute; border-radius:50%; background:#fff; box-shadow:0 0 6px var(--t-glow); animation: vel-twinkle 3s ease-in-out infinite; }
@keyframes vel-twinkle { 0%,100%{opacity:.25} 50%{opacity:1} }
.vel-compass { position:absolute; top:6%; right:-40px; width:220px; height:220px; border-radius:50%;
  border:2px dashed color-mix(in srgb, var(--t-accent) 50%, transparent);
  box-shadow: inset 0 0 0 14px color-mix(in srgb, var(--t-accent) 10%, transparent); opacity:.5; }
.vel-route { position:absolute; bottom:8%; left:-30px; width:60%; height:120px;
  border-bottom:2px dashed color-mix(in srgb, var(--t-accent) 45%, transparent);
  border-radius:50%; transform:rotate(-8deg); opacity:.45; }
.vel-petal { position:absolute; border-radius:60% 0 60% 0; opacity:.5; filter: blur(.3px);
  animation: vel-float 6s ease-in-out infinite; }
@keyframes vel-float { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-12px) rotate(12deg)} }
@media (prefers-reduced-motion: reduce) {
  .vel-star, .vel-petal { animation: none !important; }
}
`;
