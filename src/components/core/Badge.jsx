import React from 'react';

/**
 * Velitas Badge — a small pill for status/labels (e.g. "Nuevo", a date chip,
 * or a template name). Tones map to semantic + brand colors.
 */
export function Badge({ tone = 'neutral', size = 'md', icon = null, style = {}, children, ...rest }) {
  const tones = {
    neutral: { background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' },
    primary: { background: 'var(--primary-soft)', color: 'var(--primary-press)', border: '1px solid transparent' },
    accent:  { background: 'var(--accent-soft)', color: 'var(--accent-hover)', border: '1px solid transparent' },
    success: { background: 'var(--teal-100)', color: 'var(--teal-600)', border: '1px solid transparent' },
  };
  const t = tones[tone] || tones.neutral;
  const pad = size === 'sm' ? '3px 9px' : '5px 12px';
  const fs = size === 'sm' ? 'var(--text-2xs)' : 'var(--text-xs)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: pad,
        fontFamily: 'var(--font-body)',
        fontSize: fs,
        fontWeight: 'var(--weight-semibold)',
        letterSpacing: '0.01em',
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...t,
        ...style,
      }}
      {...rest}
    >
      {icon && <span style={{ display: 'inline-flex', fontSize: '1.1em' }}>{icon}</span>}
      {children}
    </span>
  );
}
