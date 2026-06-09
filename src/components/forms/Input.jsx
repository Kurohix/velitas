import React, { useId } from 'react';

/**
 * Velitas Input — a labeled text field. Mobile-first sizing, soft focus ring,
 * border recolors to primary on focus. Optional helper / error text.
 */
export function Input({
  label,
  helper,
  error,
  optional = false,
  icon = null,
  id,
  style = {},
  ...rest
}) {
  const auto = useId();
  const inputId = id || auto;
  const describedBy = (helper || error) ? `${inputId}-desc` : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-semibold)',
            color: 'var(--text)',
            display: 'flex',
            alignItems: 'baseline',
            gap: '6px',
          }}
        >
          {label}
          {optional && <span style={{ color: 'var(--text-subtle)', fontWeight: 'var(--weight-regular)', fontSize: 'var(--text-xs)' }}>opcional</span>}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && (
          <span style={{ position: 'absolute', left: '14px', display: 'inline-flex', color: 'var(--text-subtle)', fontSize: '1.1em', pointerEvents: 'none' }}>
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-describedby={describedBy}
          aria-invalid={error ? 'true' : undefined}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: icon ? '13px 16px 13px 42px' : '13px 16px',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-md)',
            color: 'var(--text)',
            background: 'var(--surface)',
            border: `1.5px solid ${error ? 'var(--danger)' : 'var(--border-strong)'}`,
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
          }}
          onFocus={(e) => {
            if (!error) e.currentTarget.style.borderColor = 'var(--primary)';
            e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? 'var(--danger)' : 'var(--border-strong)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          {...rest}
        />
      </div>
      {(helper || error) && (
        <span
          id={describedBy}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-xs)',
            color: error ? 'var(--danger)' : 'var(--text-muted)',
          }}
        >
          {error || helper}
        </span>
      )}
    </div>
  );
}
