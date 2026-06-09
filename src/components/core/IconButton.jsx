import React from 'react';

/**
 * Velitas IconButton — a compact circular/rounded button for a single icon.
 * Use for toolbar / utility actions (close, edit, copy). Min 44px hit target.
 */
export function IconButton({
  variant = 'soft',
  size = 'md',
  label,
  disabled = false,
  style = {},
  children,
  ...rest
}) {
  const sizes = { sm: 36, md: 44, lg: 52 };
  const dim = sizes[size] || sizes.md;

  const variants = {
    soft:  { background: 'var(--surface-2)', color: 'var(--text)', border: '1px solid var(--border)' },
    solid: { background: 'var(--primary)', color: 'var(--text-on-primary)', border: '1px solid transparent' },
    ghost: { background: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' },
  };
  const v = variants[variant] || variants.soft;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dim,
        height: dim,
        fontSize: size === 'lg' ? '1.4em' : '1.2em',
        borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease-spring), background var(--dur-fast) var(--ease-out)',
        WebkitTapHighlightColor: 'transparent',
        ...v,
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.92)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {children}
    </button>
  );
}
