import { ReactNode, CSSProperties } from 'react';

/**
 * Small pill for status/labels — "Nuevo" tag, a date chip, a template name.
 */
export interface BadgeProps {
  /** @default "neutral" */
  tone?: 'neutral' | 'primary' | 'accent' | 'success';
  /** @default "md" */
  size?: 'sm' | 'md';
  /** Optional leading icon element. */
  icon?: ReactNode;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
