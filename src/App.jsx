import React, { useEffect, useRef, useState } from 'react'
import { GreetingCard } from './components/velitas/GreetingCard.jsx'
import { CandleScene } from './components/velitas/CandleScene.jsx'
import { TemplateCard } from './components/velitas/TemplateCard.jsx'
import { Button } from './components/core/Button.jsx'
import { IconButton } from './components/core/IconButton.jsx'
import { Input } from './components/forms/Input.jsx'
import { Textarea } from './components/forms/Textarea.jsx'
import mark from './assets/velitas-mark.svg'
import { Cake, User, Calendar, Link as LinkIcon, Share, Download, Copy, Check, Sparkles, ArrowLeft } from './icons.jsx'

/* ---- Datos en el HASH de la URL (sin backend): #t=&n=&d=&m=&from= ---- */
const TEMPLATES = [
  { k: 'pirate',   name: 'Aventura pirata', tag: 'Mar y tesoros' },
  { k: 'space',    name: 'Galáctico',       tag: 'Estrellas y neón' },
  { k: 'floral',   name: 'Floral pastel',   tag: 'Suave y delicado' },
  { k: 'romance',  name: 'Amor',            tag: 'Para tu pareja' },
  { k: 'fiesta',   name: 'Fiesta',          tag: 'Para tu mejor amigx' },
  { k: 'tropical', name: 'Tropical',        tag: 'Verano y playa' },
  { k: 'gala',     name: 'Gala',            tag: 'Elegante y de gala' },
  { k: 'dulce',    name: 'Dulce',           tag: 'Para los más peques' },
  { k: 'bosque',   name: 'Jardín',          tag: 'Botánico y natural' },
]

function parseHash() {
  const p = new URLSearchParams(location.hash.replace(/^#/, ''))
  return {
    theme: p.get('t') || 'pirate',
    name: p.get('n') || '',
    date: p.get('d') || '',
    message: p.get('m') || '',
    from: p.get('from') || '',
    has: p.has('n'),
  }
}
function buildHash({ theme, name, date, message, from }) {
  const p = new URLSearchParams()
  p.set('t', theme)
  p.set('n', name)
  if (date) p.set('d', date)
  if (message) p.set('m', message)
  if (from) p.set('from', from)
  return p.toString()
}
const shareLink = (data) => `${location.origin}${location.pathname}#${buildHash(data)}`

export default function App() {
  const [route, setRoute] = useState(() => (parseHash().has ? 'greeting' : 'editor'))

  // Estado del editor (persiste aunque vayas a "vista previa" y vuelvas)
  const [theme, setTheme] = useState('pirate')
  const [data, setData] = useState({ name: '', from: '', date: '', message: '' })
  const [linkReady, setLinkReady] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onHash = () => setRoute(parseHash().has ? 'greeting' : 'editor')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === 'greeting') {
    return <Greeting onCreate={() => { location.hash = '' }} />
  }

  return (
    <Editor
      theme={theme} setTheme={setTheme}
      data={data} setData={setData}
      linkReady={linkReady} setLinkReady={setLinkReady}
      copied={copied} setCopied={setCopied}
    />
  )
}

/* ============================ FELICITACIÓN ============================ */
function Greeting({ onCreate }) {
  const d = parseHash()
  // Penumbra con velitas → al soplar, se revela la tarjeta con confeti.
  const [celebrating, setCelebrating] = useState(false)  // dispara reveal + confeti
  const [sceneUp, setSceneUp] = useState(true)           // escena montada (se disuelve encima)

  return (
    <div className="vel-app" style={{ padding: 0, alignItems: 'stretch' }}>
      <div style={{ position: 'relative', width: '100%', minHeight: '100dvh', display: 'flex' }}>
        {/* La tarjeta vive debajo desde el inicio; su reveal se dispara al soplar
            para que el cambio penumbra→celebración sea un crossfade sin cortes. */}
        <GreetingCard
          theme={d.theme}
          name={d.name || 'tu nombre aquí'}
          date={d.date}
          message={d.message}
          fromName={d.from}
          fullBleed
          celebrate={celebrating}
          reveal={celebrating}
        />

        {sceneUp && (
          <CandleScene
            theme={d.theme}
            name={d.name}
            onReveal={() => setCelebrating(true)}
            onDone={() => setSceneUp(false)}
          />
        )}

        {celebrating && (
          <button
            type="button"
            onClick={onCreate}
            aria-label="Crea la tuya con Velitas"
            className="vel-crea"
            style={{
              position: 'fixed', left: '50%', bottom: 'calc(env(safe-area-inset-bottom, 0px) + 18px)',
              transform: 'translateX(-50%)', zIndex: 20,
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '11px 18px', borderRadius: 'var(--radius-pill)',
              background: 'var(--t-accent)', color: 'var(--t-bg)', border: 'none',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
              boxShadow: 'var(--shadow-lg)', cursor: 'pointer',
            }}
          >
            <Sparkles size={16} /> Crea la tuya
          </button>
        )}
      </div>
    </div>
  )
}

/* =============================== EDITOR =============================== */
function Editor({ theme, setTheme, data, setData, linkReady, setLinkReady, copied, setCopied }) {
  const captureRef = useRef(null)
  const set = (key) => (e) => { setData({ ...data, [key]: e.target.value }); setLinkReady(false) }
  const canGenerate = data.name.trim().length > 0
  const link = shareLink({ theme, ...data })

  const generate = () => { if (canGenerate) setLinkReady(true) }
  const preview = () => { if (canGenerate) location.hash = buildHash({ theme, ...data }) }

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch { /* noop */ }
  }
  const whatsapp = () => {
    const text = `¡Te hice una felicitación de cumpleaños! 🎂 Ábrela aquí: ${link}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  const download = async () => {
    const node = captureRef.current
    if (!node) return
    try {
      const { toPng } = await import('html-to-image')
      if (document.fonts && document.fonts.ready) await document.fonts.ready
      const url = await toPng(node, { pixelRatio: 2, cacheBust: true })
      const a = document.createElement('a')
      a.href = url
      a.download = `felicitacion-${(data.name || 'velitas').toLowerCase().replace(/\s+/g, '-')}.png`
      a.click()
    } catch {
      alert('No se pudo generar la imagen. Intenta de nuevo.')
    }
  }

  return (
    <div className="vel-app">
      <div className="vel-editor-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', padding: '22px 22px 36px' }}>
          {/* Marca */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <img src={mark} width="24" height="28" alt="" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', color: 'var(--ink-900)' }}>Velitas</span>
          </div>

          <div>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 28, lineHeight: 1.12, letterSpacing: '-0.01em', color: 'var(--text)', textWrap: 'balance' }}>
              Crea una felicitación que se recuerde
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Elige una plantilla, escribe tu mensaje y comparte el enlace por WhatsApp.
            </p>
          </div>

          {/* 1 · Plantilla */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>1 · Elige una plantilla</span>
            <div role="radiogroup" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9 }}>
              {TEMPLATES.map((t) => (
                <TemplateCard key={t.k} theme={t.k} name={t.name} tagline={t.tag}
                  selected={theme === t.k} onSelect={() => { setTheme(t.k); setLinkReady(false) }} />
              ))}
            </div>
          </div>

          {/* 2 · Personaliza */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>2 · Personaliza</span>
            <Input label="¿Quién cumple años?" placeholder="Ej. Lucía" icon={<Cake />} value={data.name} onChange={set('name')} />
            <Input label="Tu nombre" placeholder="Ej. Mateo" icon={<User />} value={data.from} onChange={set('from')} />
            <Input label="Fecha" optional placeholder="8 de junio" icon={<Calendar />} value={data.date} onChange={set('date')} />
            <Textarea label="Tu mensaje" helper="Lo verá al abrir el enlace." maxLength={200} rows={4} value={data.message} onChange={set('message')} />
          </div>

          {/* 3 · Comparte */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>3 · Comparte</span>

            {!linkReady ? (
              <>
                <Button variant="primary" size="lg" block disabled={!canGenerate} iconLeft={<LinkIcon />} onClick={generate}>
                  Generar enlace
                </Button>
                <Button variant="ghost" size="lg" block disabled={!canGenerate} iconLeft={<Sparkles />} onClick={preview}>
                  Vista previa
                </Button>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '8px 8px 8px 14px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-flex', flex: '0 0 auto' }}><LinkIcon size={16} /></span>
                  <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {link.replace(/^https?:\/\//, '')}
                  </span>
                  <IconButton label="Copiar enlace" variant={copied ? 'solid' : 'soft'} size="sm" onClick={copy}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </IconButton>
                </div>
                <Button variant="whatsapp" size="lg" block iconLeft={<Share />} onClick={whatsapp}>
                  Compartir por WhatsApp
                </Button>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Button variant="ghost" size="lg" block iconLeft={<Sparkles />} onClick={preview}>Vista previa</Button>
                  <Button variant="ghost" size="lg" block iconLeft={<Download />} onClick={download}>Descargar</Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Nodo oculto para capturar la imagen descargable */}
      <div ref={captureRef} style={{ position: 'fixed', left: -99999, top: 0, width: 440, pointerEvents: 'none' }} aria-hidden="true">
        <GreetingCard theme={theme} name={data.name || 'tu nombre'} date={data.date} message={data.message} fromName={data.from} celebrate={false} />
      </div>
    </div>
  )
}
