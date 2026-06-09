import React, { useEffect, useRef, useState } from 'react';
import { Mic, Wind } from '../../icons.jsx';

/**
 * Velitas — CandleScene.
 * El momento que hace memorable a Velitas: al abrir el enlace ves unas velitas
 * encendidas en penumbra y las apagas SOPLANDO (micrófono real) o tocándolas.
 * Cuando se apagan, la escena se aclara y llama a `onBlow()` para revelar la
 * felicitación con confeti.
 *
 *  - Tap/Enter en cualquier punto → las apaga (siempre disponible, sin permisos).
 *  - "Soplar de verdad" → pide micrófono; el aliento real hace temblar e inclinar
 *    las llamas y, sostenido, las apaga. Si no hay permiso/soporte, cae a tap.
 *  - Respeta prefers-reduced-motion: sin parpadeo ni humo, apagado breve por opacidad.
 */
export function CandleScene({ theme = 'pirate', name = '', onReveal, onDone, candleCount = 5 }) {
  const [phase, setPhase] = useState('lit');          // 'lit' | 'out'
  const [mic, setMic] = useState('idle');             // 'idle' | 'listening' | 'denied'
  const sceneRef = useRef(null);
  const audioRef = useRef(null);
  const calledRef = useRef(false);

  const reduced = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Velitas con alturas/posiciones orgánicas (deterministas) — no perfecta simetría.
  const candles = React.useMemo(() => {
    const n = Math.max(3, Math.min(7, candleCount));
    const r = pseudo(theme.length + n);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      h: 64 + Math.round(r(i + 1) * 30),       // alto del cuerpo 64–94
      lean: (r(i + 5) - 0.5) * 4,              // inclinación base sutil
      flickDelay: r(i + 9) * 1.4,             // desfase de parpadeo (ninguna en sincronía)
      flickDur: 0.7 + r(i + 13) * 0.5,
      glowDelay: r(i + 17) * 1.2,
    }));
  }, [candleCount, theme]);

  // ---- Apagar las velitas (de izquierda a derecha, como un soplido que barre) ----
  const extinguish = () => {
    if (phase === 'out' || calledRef.current) return;
    calledRef.current = true;
    setPhase('out');
    stopMic();
    // 1) en cuanto las llamas mueren, revela la tarjeta DEBAJO mientras esta
    //    escena se disuelve encima (crossfade penumbra → celebración).
    setTimeout(() => onReveal?.(), reduced ? 160 : 400);
    // 2) cuando la penumbra terminó de desvanecerse, desmonta la escena.
    setTimeout(() => onDone?.(), reduced ? 320 : 980);
  };

  // ---- Micrófono: detectar soplido (energía sostenida de banda ancha) ----
  const startMic = async (e) => {
    e?.stopPropagation();
    if (mic === 'listening' || phase === 'out') return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      await ctx.resume?.();   // algunos navegadores arrancan suspendidos
      const srcNode = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      srcNode.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      audioRef.current = { ctx, stream, raf: 0 };
      setMic('listening');

      let sustained = 0;
      let last = performance.now();
      const tick = () => {
        const now = performance.now();
        const dt = now - last; last = now;
        analyser.getFloatTimeDomainData(buf);
        // RMS = volumen; el soplido es ruido sostenido y fuerte.
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        const level = Math.min(1, Math.max(0, (rms - 0.04) / 0.20));
        // actualizar la inclinación de las llamas directo en el DOM (sin re-render).
        if (sceneRef.current) sceneRef.current.style.setProperty('--blow', level.toFixed(3));
        sustained = level > 0.45 ? sustained + dt : Math.max(0, sustained - dt * 1.6);
        if (sustained > 320) { extinguish(); return; }
        audioRef.current.raf = requestAnimationFrame(tick);
      };
      audioRef.current.raf = requestAnimationFrame(tick);
    } catch {
      setMic('denied');
    }
  };

  const stopMic = () => {
    const a = audioRef.current;
    if (!a) return;
    cancelAnimationFrame(a.raf);
    a.stream?.getTracks().forEach((t) => t.stop());
    a.ctx?.close?.();
    audioRef.current = null;
  };
  useEffect(() => () => stopMic(), []);

  const out = phase === 'out';

  return (
    <div
      ref={sceneRef}
      role="button"
      tabIndex={0}
      aria-label="Sopla o toca para apagar las velitas"
      onClick={extinguish}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); extinguish(); } }}
      className={`theme-${theme} vel-scene`}
      style={{
        position: 'absolute', inset: 0, zIndex: 30, cursor: 'pointer',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: 'var(--space-7) var(--space-5)', boxSizing: 'border-box',
        color: '#F6ECDE', userSelect: 'none', overflow: 'hidden',
        // base = fondo del tema (al aclararse, empata con la GreetingCard de abajo).
        backgroundColor: 'var(--t-bg)',
        opacity: out ? 0 : 1,
        transition: out
          ? `opacity ${reduced ? 240 : 520}ms var(--ease-out)`
          : 'opacity 240ms var(--ease-out)',
      }}
    >
      <style>{css}</style>

      {/* Penumbra cálida: la habitación con las luces bajas para el pastel.
          Al apagar, se desvanece y deja ver el fondo del tema. */}
      <div aria-hidden className="vel-scene__dim" style={{ opacity: out ? 0 : 1 }} />
      {/* Luz que emana de las llamas (se apaga con ellas). */}
      <div aria-hidden className="vel-scene__light" style={{ opacity: out ? 0 : 1 }} />

      {/* Texto */}
      <div className="vel-scene__copy" style={{ opacity: out ? 0 : 1, zIndex: 4 }}>
        <span className="vel-scene__eyebrow">Pide un deseo</span>
        <h2 className="vel-scene__title">
          {name ? <>Sopla las velitas,<br /><em>{name}</em></> : 'Sopla las velitas'}
        </h2>
      </div>

      {/* Velitas */}
      <div className="vel-candles" style={{ zIndex: 4, opacity: out && reduced ? 0 : 1 }}>
        {candles.map((c, i) => (
          <Candle key={c.id} c={c} index={i} count={candles.length} out={out} reduced={reduced} />
        ))}
      </div>

      {/* Pista / afordancia */}
      <div className="vel-scene__hint" style={{ opacity: out ? 0 : 1, zIndex: 4 }}>
        {mic === 'listening' ? (
          <span className="vel-chip vel-chip--live">
            <span className="vel-chip__pulse" aria-hidden /> Sopla hacia el micrófono…
          </span>
        ) : (
          <>
            <button type="button" className="vel-chip vel-chip--mic" onClick={startMic}>
              <Mic size={15} /> Soplar de verdad
            </button>
            <span className="vel-scene__or">
              {mic === 'denied'
                ? <><Wind size={14} /> Tócalas para apagarlas</>
                : <>o toca las velitas</>}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- Una velita -------------------------------- */
function Candle({ c, index, count, out, reduced }) {
  // barrido de izquierda a derecha al apagar
  const sweep = (index / Math.max(1, count - 1)) * (reduced ? 0 : 220);
  return (
    <div className="vel-candle" style={{ '--lean': `${c.lean}deg` }}>
      {/* Llama (se apaga con un escalón rápido) */}
      <div
        className="vel-flamewrap"
        style={{
          // al apagar, se detiene el flicker para que el transform inline (encoger) aplique
          animation: out ? 'none' : undefined,
          animationDelay: out ? undefined : `${c.flickDelay}s`,
          animationDuration: out ? undefined : `${c.flickDur}s`,
          opacity: out ? 0 : 1,
          transform: out ? 'translateY(2px) scaleY(0.2) scaleX(0.7)' : undefined,
          transition: `opacity 180ms var(--ease-out) ${sweep}ms, transform 200ms var(--ease-out) ${sweep}ms`,
        }}
      >
        <span className="vel-glow" style={{ animationDelay: `${c.glowDelay}s` }} />
        <span className="vel-flame"><span className="vel-flame__core" /></span>
      </div>

      {/* Humo (solo al apagar, con movimiento) */}
      {out && !reduced && (
        <span className="vel-smoke" style={{ animationDelay: `${sweep + 40}ms` }} />
      )}

      {/* Pabilo */}
      <span className="vel-wick" />

      {/* Cuerpo de la velita (mismo lenguaje visual que el logo) */}
      <span className="vel-body" style={{ height: c.h }}>
        <span className="vel-body__wax" />
        <span className="vel-body__sheen" />
      </span>
    </div>
  );
}

/* deterministic pseudo-random in [0,1) */
function pseudo(seed) {
  return (n) => {
    const x = Math.sin(seed * 91.7 + n * 53.13) * 10000;
    return x - Math.floor(x);
  };
}

const css = `
.vel-scene__dim {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(125% 95% at 50% 46%, color-mix(in srgb, var(--t-bg) 24%, #15100A) 0%, #120D08 76%);
  transition: opacity 520ms var(--ease-out);
}
.vel-scene__light {
  position: absolute; left: 50%; top: 52%; width: 360px; height: 320px; z-index: 2;
  transform: translate(-50%, -50%); pointer-events: none; filter: blur(8px);
  background: radial-gradient(circle at 50% 50%,
    rgba(255,190,99,0.42) 0%, rgba(242,86,106,0.20) 34%, transparent 66%);
  mix-blend-mode: screen;
  animation: vel-breathe 3.4s ease-in-out infinite;
  transition: opacity 360ms var(--ease-out);
}
@keyframes vel-breathe { 0%,100% { opacity: .9; transform: translate(-50%,-50%) scale(1); } 50% { opacity: 1; transform: translate(-50%,-50%) scale(1.06); } }

.vel-scene__copy { position: relative; margin-bottom: var(--space-6); transition: opacity 300ms var(--ease-out); }
.vel-scene__eyebrow {
  display: block; font-family: var(--font-body); font-size: 12px; font-weight: 700;
  letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold-400);
}
.vel-scene__title {
  margin: 10px 0 0; font-family: var(--font-display); font-weight: 600;
  font-size: clamp(26px, 7.4vw, 36px); line-height: 1.12; letter-spacing: -0.01em;
  color: #FBF2E6; text-wrap: balance; text-shadow: 0 2px 30px rgba(0,0,0,0.5);
}
.vel-scene__title em { font-style: normal; color: var(--gold-400); }

.vel-candles {
  position: relative; display: flex; align-items: flex-end; justify-content: center;
  gap: 14px; height: 150px; transition: opacity 240ms var(--ease-out);
}
.vel-candle { position: relative; display: flex; flex-direction: column; align-items: center; }

/* --- llama --- */
.vel-flamewrap {
  position: relative; width: 18px; height: 26px; margin-bottom: -3px;
  transform-origin: 50% 100%;
  animation-name: vel-flicker; animation-iteration-count: infinite; animation-timing-function: ease-in-out;
  /* inclinación en vivo por el soplido del micrófono */
  rotate: calc(var(--blow, 0) * 26deg + var(--lean, 0deg));
  filter: drop-shadow(0 0 10px rgba(255,176,84,0.55));
}
.vel-glow {
  position: absolute; left: 50%; top: 46%; width: 54px; height: 60px; transform: translate(-50%,-50%);
  background: radial-gradient(circle, rgba(255,196,110,0.55) 0%, rgba(242,86,106,0.22) 45%, transparent 70%);
  filter: blur(5px); mix-blend-mode: screen;
  animation: vel-glowpulse 1.6s ease-in-out infinite;
}
.vel-flame {
  position: absolute; left: 50%; bottom: 0; width: 15px; height: 15px; transform: translateX(-50%) rotate(45deg);
  border-radius: 0 50% 50% 50%;
  background: radial-gradient(120% 120% at 50% 80%, #FFD27A 0%, #FF8090 42%, #E23F58 100%);
  box-shadow: 0 0 12px rgba(242,86,106,0.5);
}
.vel-flame__core {
  position: absolute; left: 50%; top: 56%; width: 8px; height: 8px; transform: translate(-50%,-50%) rotate(-45deg);
  border-radius: 0 50% 50% 50%;
  background: radial-gradient(120% 120% at 50% 80%, #FFF6E2 0%, #F0BE63 55%, #E2A33C 100%);
}
@keyframes vel-flicker {
  0%,100% { transform: scaleY(1) scaleX(1) skewX(0deg); }
  25%     { transform: scaleY(1.08) scaleX(0.96) skewX(2.5deg); }
  50%     { transform: scaleY(0.94) scaleX(1.04) skewX(-1.5deg); }
  75%     { transform: scaleY(1.05) scaleX(0.98) skewX(1.5deg); }
}
@keyframes vel-glowpulse { 0%,100% { opacity: .75; } 50% { opacity: 1; } }

/* --- humo al apagar --- */
.vel-smoke {
  position: absolute; left: 50%; bottom: 24px; width: 5px; height: 5px; border-radius: 50%;
  background: rgba(214,206,196,0.5); pointer-events: none;
  animation: vel-smoke 1.3s var(--ease-out) forwards;
}
@keyframes vel-smoke {
  0%   { opacity: 0; transform: translate(-50%, 0) scale(0.6); filter: blur(1px); }
  18%  { opacity: 0.7; }
  100% { opacity: 0; transform: translate(calc(-50% + 8px), -54px) scale(2.4); filter: blur(7px); }
}

/* --- pabilo + cuerpo (lenguaje del logo) --- */
.vel-wick { width: 2px; height: 6px; border-radius: 1px; background: #3A2A1A; }
.vel-body {
  position: relative; width: 14px; border-radius: 5px 5px 6px 6px;
  background: linear-gradient(180deg, #F2566A 0%, #DB3450 100%);
  box-shadow: 0 6px 16px rgba(219,52,80,0.30), inset 0 -6px 12px rgba(120,20,36,0.25);
  rotate: var(--lean, 0deg); transform-origin: 50% 100%;
}
.vel-body__wax {
  position: absolute; top: -2px; left: 50%; transform: translateX(-50%);
  width: 16px; height: 5px; border-radius: 50%; background: #FF8E9C;
}
.vel-body__sheen {
  position: absolute; top: 5px; left: 3px; width: 3px; height: 64%;
  border-radius: 2px; background: rgba(255,255,255,0.32);
}

/* --- pista / chips --- */
.vel-scene__hint {
  position: relative; margin-top: var(--space-7); display: flex; flex-direction: column;
  align-items: center; gap: 10px; transition: opacity 300ms var(--ease-out);
}
.vel-chip {
  display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-body);
  font-size: 14px; font-weight: 600; color: #FBF2E6; cursor: pointer;
  padding: 11px 20px; border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.10); border: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  transition: transform 160ms var(--ease-out), background 160ms var(--ease-out);
}
.vel-chip--mic:hover { background: rgba(255,255,255,0.16); }
.vel-chip--mic:active { transform: scale(0.97); }
.vel-chip--live { background: rgba(226,163,60,0.16); border-color: rgba(240,190,99,0.5); color: var(--gold-400); cursor: default; }
.vel-chip__pulse {
  width: 9px; height: 9px; border-radius: 50%; background: var(--gold-400);
  box-shadow: 0 0 0 0 rgba(240,190,99,0.6); animation: vel-pulse 1.4s ease-out infinite;
}
@keyframes vel-pulse {
  0%   { box-shadow: 0 0 0 0 rgba(240,190,99,0.55); }
  70%  { box-shadow: 0 0 0 12px rgba(240,190,99,0); }
  100% { box-shadow: 0 0 0 0 rgba(240,190,99,0); }
}
.vel-scene__or {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: var(--font-body); font-size: 12.5px; color: rgba(246,236,222,0.62);
}

@media (prefers-reduced-motion: reduce) {
  .vel-flamewrap, .vel-glow, .vel-scene__light, .vel-chip__pulse { animation: none !important; }
}
`;
