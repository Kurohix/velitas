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
  reveal = undefined,
  style = {},
}) {
  const [internalEntered, setInternalEntered] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setInternalEntered(true), 60);
    return () => clearTimeout(t);
  }, []);
  // Cuando `reveal` se pasa, el padre controla la entrada (p. ej. tras soplar
  // las velitas); si no, la tarjeta se revela sola al montar.
  const entered = reveal === undefined ? internalEntered : reveal;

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
const Decor = ({ children }) => (
  <div aria-hidden="true" className="vel-decor" style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
    {children}
  </div>
);

function ThemeDecor({ theme }) {
  if (theme === 'space') {
    return (
      <Decor>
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
      </Decor>
    );
  }
  if (theme === 'pirate') {
    return <Decor><span className="vel-compass" /><span className="vel-route" /></Decor>;
  }

  if (theme === 'gala') {
    return (
      <Decor>
        <span className="vel-corner vel-corner--tl" />
        <span className="vel-corner vel-corner--br" />
        {Array.from({ length: 34 }).map((_, i) => {
          const r = pseudo(i + 3);
          return (
            <span key={i} className="vel-gold" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 2 + r(3) * 3, height: 2 + r(3) * 3,
              animationDelay: `${r(4) * 2.6}s`,
            }} />
          );
        })}
      </Decor>
    );
  }

  if (theme === 'romance') {
    return (
      <Decor>
        {Array.from({ length: 9 }).map((_, i) => {
          const r = pseudo(i + 21);
          return (
            <span key={i} className="vel-bokeh" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 16 + r(3) * 58, height: 16 + r(3) * 58,
              background: `var(--t-confetti-${(i % 4) + 1})`,
              animationDelay: `${r(4) * 5}s`,
            }} />
          );
        })}
      </Decor>
    );
  }

  if (theme === 'fiesta') {
    const shapes = ['rect', 'tri', 'circle'];
    return (
      <Decor>
        {Array.from({ length: 11 }).map((_, i) => {
          const r = pseudo(i + 33);
          const shape = shapes[i % 3];
          const s = 9 + r(3) * 9;
          return (
            <span key={i} className="vel-cfetti" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 90}%`,
              width: s, height: shape === 'rect' ? s * 0.5 : s,
              background: `var(--t-confetti-${(i % 4) + 1})`,
              borderRadius: shape === 'circle' ? '50%' : '1px',
              clipPath: shape === 'tri' ? 'polygon(50% 0,100% 100%,0 100%)' : 'none',
              ['--rot']: `${r(4) * 60 - 30}deg`,
              animationDelay: `${r(5) * 4}s`,
            }} />
          );
        })}
      </Decor>
    );
  }

  if (theme === 'tropical') {
    return (
      <Decor>
        <span className="vel-sun" />
        <span className="vel-leafblob vel-leafblob--tl" />
        <span className="vel-leafblob vel-leafblob--br" />
        {Array.from({ length: 5 }).map((_, i) => {
          const r = pseudo(i + 45);
          return (
            <span key={i} className="vel-leaf-sm" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 14 + r(3) * 16, height: 14 + r(3) * 16,
              background: i % 2 ? 'var(--t-accent-2)' : 'var(--t-accent)',
              animationDelay: `${r(4) * 5}s`,
            }} />
          );
        })}
      </Decor>
    );
  }

  if (theme === 'dulce') {
    return (
      <Decor>
        {Array.from({ length: 3 }).map((_, i) => {
          const r = pseudo(i + 57);
          return (
            <span key={`b${i}`} className="vel-balloon" style={{
              left: `${12 + r(1) * 72}%`, top: `${10 + r(2) * 30}%`,
              width: 30 + r(3) * 14, height: (30 + r(3) * 14) * 1.2,
              background: `var(--t-confetti-${(i % 4) + 1})`,
              animationDelay: `${r(4) * 4}s`,
            }} />
          );
        })}
        {Array.from({ length: 9 }).map((_, i) => {
          const r = pseudo(i + 71);
          return (
            <span key={`s${i}`} className="vel-sprinkle" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 8, height: 3,
              background: `var(--t-confetti-${(i % 4) + 1})`,
              transform: `rotate(${r(3) * 120 - 60}deg)`,
            }} />
          );
        })}
      </Decor>
    );
  }

  if (theme === 'bosque') {
    return (
      <Decor>
        {Array.from({ length: 8 }).map((_, i) => {
          const r = pseudo(i + 83);
          return (
            <span key={i} className="vel-leaf-sm" style={{
              left: `${r(1) * 100}%`, top: `${r(2) * 100}%`,
              width: 16 + r(3) * 22, height: 16 + r(3) * 22,
              background: i % 2 ? 'var(--t-accent-2)' : 'var(--t-accent)',
              opacity: 0.42,
              animationDelay: `${r(4) * 5}s`,
            }} />
          );
        })}
      </Decor>
    );
  }

  // floral (default)
  return (
    <Decor>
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
    </Decor>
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

/* gala — polvo de oro + esquinas art-déco */
.vel-gold { position:absolute; border-radius:50%; background:var(--t-accent);
  box-shadow:0 0 6px var(--t-glow); animation: vel-twinkle 2.6s ease-in-out infinite; }
.vel-corner { position:absolute; width:54px; height:54px; opacity:.6;
  border-color: color-mix(in srgb, var(--t-accent) 60%, transparent); }
.vel-corner--tl { top:18px; left:18px; border-top:1.5px solid; border-left:1.5px solid; }
.vel-corner--br { bottom:18px; right:18px; border-bottom:1.5px solid; border-right:1.5px solid; }

/* romance — orbes bokeh */
.vel-bokeh { position:absolute; border-radius:50%; filter:blur(6px); opacity:.34;
  mix-blend-mode:screen; animation: vel-drift 9s ease-in-out infinite; }
@keyframes vel-drift { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(10px,-16px) scale(1.12)} }

/* fiesta — confeti flotante */
.vel-cfetti { position:absolute; opacity:.72; animation: vel-sway 5s ease-in-out infinite; }
@keyframes vel-sway {
  0%,100%{ transform: translateY(0) rotate(var(--rot,0deg)); }
  50%    { transform: translateY(-14px) rotate(calc(var(--rot,0deg) + 18deg)); }
}

/* tropical — sol + hojas */
.vel-sun { position:absolute; top:-46px; right:-46px; width:200px; height:200px; border-radius:50%;
  background: radial-gradient(circle, rgba(255,200,120,0.5) 0%, transparent 68%);
  filter:blur(8px); mix-blend-mode:screen; }
.vel-leafblob { position:absolute; width:150px; height:150px; opacity:.14;
  border-radius:0 100% 0 100% / 0 100% 0 100%;
  background: linear-gradient(135deg, var(--t-accent-2), transparent); }
.vel-leafblob--tl { top:-30px; left:-40px; transform: rotate(8deg); }
.vel-leafblob--br { bottom:-30px; right:-44px; transform: rotate(190deg); }
.vel-leaf-sm { position:absolute; border-radius:0 100% 0 100% / 0 100% 0 100%; opacity:.5;
  animation: vel-float 7s ease-in-out infinite; }

/* dulce — globos + chispas */
.vel-balloon { position:absolute; opacity:.58;
  border-radius:48% 48% 50% 50% / 44% 44% 56% 56%;
  box-shadow: inset -6px -8px 14px rgba(0,0,0,0.10), inset 6px 6px 12px rgba(255,255,255,0.30);
  animation: vel-rise 8s ease-in-out infinite; }
.vel-balloon::after { content:''; position:absolute; left:50%; bottom:-24px; width:1px; height:24px;
  background: rgba(90,70,96,0.22); transform: translateX(-50%); }
@keyframes vel-rise { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
.vel-sprinkle { position:absolute; border-radius:2px; opacity:.62; }

@media (prefers-reduced-motion: reduce) {
  .vel-star, .vel-petal, .vel-gold, .vel-bokeh, .vel-cfetti,
  .vel-leaf-sm, .vel-balloon { animation: none !important; }
}
`;
