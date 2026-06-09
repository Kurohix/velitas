import React from 'react';

/**
 * Velitas TemplateCard — a selectable tile in the visual template picker.
 * Renders a live mini-preview using the chosen theme's own tokens (gradient,
 * accents, display font). Selected state shows a coral ring + check.
 */
export function TemplateCard({
  theme,            // 'pirate' | 'space' | 'floral'
  name,
  tagline,
  selected = false,
  onSelect,
  style = {},
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`theme-${theme}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        padding: '10px',
        textAlign: 'left',
        background: 'var(--surface)',
        border: `2px solid ${selected ? 'var(--primary)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        boxShadow: selected ? 'var(--shadow-md)' : 'var(--shadow-xs)',
        transition: 'transform var(--dur-fast) var(--ease-spring), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
      onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {/* Live theme preview */}
      <div
        style={{
          position: 'relative',
          height: '92px',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          background: 'linear-gradient(155deg, var(--t-bg), var(--t-bg-2))',
          backgroundColor: 'var(--t-bg)',
          backgroundImage: 'var(--t-bg-image), linear-gradient(155deg, var(--t-bg), var(--t-bg-2))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--t-display)',
            fontSize: '1.6rem',
            fontWeight: 600,
            color: 'var(--t-accent)',
            textShadow: '0 0 18px var(--t-glow)',
            lineHeight: 1,
          }}
        >
          Aa
        </span>
        {/* accent dots */}
        <div style={{ position: 'absolute', bottom: '8px', left: '8px', display: 'flex', gap: '4px' }}>
          {[1, 2, 3, 4].map((n) => (
            <span key={n} style={{ width: 8, height: 8, borderRadius: '50%', background: `var(--t-confetti-${n})` }} />
          ))}
        </div>
        {selected && (
          <span
            style={{
              position: 'absolute', top: '8px', right: '8px',
              width: 22, height: 22, borderRadius: '50%',
              background: 'var(--primary)', color: '#fff',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', boxShadow: 'var(--shadow-sm)',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', padding: '0 2px 2px' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--text)' }}>
          {name}
        </span>
        {tagline && (
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            {tagline}
          </span>
        )}
      </div>
    </button>
  );
}
