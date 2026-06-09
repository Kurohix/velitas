import { ReactNode, CSSProperties } from 'react';

/**
 * Primary call-to-action button for Velitas. Verb-first labels, sentence case.
 * Use exactly one `primary` action per view; `whatsapp` only for the share action.
 *
 * @startingPoint section="Core" subtitle="CTA button — primary / secondary / ghost / whatsapp" viewport="700x200"
 */
export interface ButtonProps {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'whatsapp';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Full-width (stacks nicely on mobile). @default false */
  block?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  /** Icon element rendered before the label (e.g. a Lucide <i>). */
  iconLeft?: ReactNode;
  /** Icon element rendered after the label. */
  iconRight?: ReactNode;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
