import React from 'react';

/**
 * Velitas Button — the primary call-to-action primitive.
 * Variants: primary (flame coral), secondary (gold), ghost, whatsapp.
 * Sizes: sm, md, lg, block. Supports leading/trailing icons via children.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  type = 'button',
  iconLeft = null,
  iconRight = null,
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: { padding: '8px 14px', fontSize: 'var(--text-sm)', gap: '6px', radius: 'var(--radius-md)' },
    md: { padding: '12px 20px', fontSize: 'var(--text-md)', gap: '8px', radius: 'var(--radius-md)' },
    lg: { padding: '16px 26px', fontSize: 'var(--text-lg)', gap: '10px', radius: 'var(--radius-lg)' },
  };

  const variants = {
    primary: {
      background: 'var(--primary)',
      color: 'var(--text-on-primary)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-sm)',
    },
    secondary: {
      background: 'var(--accent)',
      color: 'var(--text-on-accent)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-sm)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--primary)',
      border: '1px solid var(--border-strong)',
      boxShadow: 'none',
    },
    whatsapp: {
      background: 'var(--whatsapp)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-sm)',
    },
  };

  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`vel-btn vel-btn--${variant}`}
      style={{
        display: block ? 'flex' : 'inline-flex',
        width: block ? '100%' : 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        padding: s.padding,
        fontSize: s.fontSize,
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--weight-semibold)',
        lineHeight: 1,
        letterSpacing: '0.005em',
        borderRadius: s.radius,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease-spring), background var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
        WebkitTapHighlightColor: 'transparent',
        ...v,
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {iconLeft && <span style={{ display: 'inline-flex', fontSize: '1.15em' }}>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: 'inline-flex', fontSize: '1.15em' }}>{iconRight}</span>}
    </button>
  );
}
