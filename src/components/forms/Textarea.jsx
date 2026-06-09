import React, { useId } from 'react';

/**
 * Velitas Textarea — labeled multi-line field for the greeting message.
 * Optional live character counter.
 */
export function Textarea({
  label,
  helper,
  error,
  optional = false,
  maxLength,
  value,
  rows = 4,
  id,
  style = {},
  ...rest
}) {
  const auto = useId();
  const inputId = id || auto;
  const count = typeof value === 'string' ? value.length : 0;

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
      <textarea
        id={inputId}
        rows={rows}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? 'true' : undefined}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '13px 16px',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-md)',
          lineHeight: 'var(--leading-normal)',
          color: 'var(--text)',
          background: 'var(--surface)',
          border: `1.5px solid ${error ? 'var(--danger)' : 'var(--border-strong)'}`,
          borderRadius: 'var(--radius-md)',
          outline: 'none',
          resize: 'vertical',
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
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: error ? 'var(--danger)' : 'var(--text-muted)' }}>
          {error || helper}
        </span>
        {maxLength && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: count > maxLength * 0.9 ? 'var(--warning)' : 'var(--text-subtle)' }}>
            {count}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
