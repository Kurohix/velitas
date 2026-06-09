import { ReactNode, CSSProperties } from 'react';

/**
 * Compact icon-only button. Always pass `label` for accessibility.
 * Minimum 44px hit target on mobile.
 */
export interface IconButtonProps {
  /** @default "soft" */
  variant?: 'soft' | 'solid' | 'ghost';
  /** @default "md" (44px) */
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label (required) — used for aria-label and title. */
  label: string;
  disabled?: boolean;
  style?: CSSProperties;
  /** The icon element. */
  children?: ReactNode;
}

export function IconButton(props: IconButtonProps): JSX.Element;
