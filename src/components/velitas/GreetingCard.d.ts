import { CSSProperties } from 'react';

/**
 * The final felicitación card. Applies the theme scope, paints the themed
 * background + decoration, animates the hero name in, and fires a one-shot
 * confetti burst. Self-contained — provides its own themed surface.
 *
 * @startingPoint section="Velitas" subtitle="Animated birthday greeting (3 themes)" viewport="430x740"
 */
export interface GreetingCardProps {
  /** Active template. @default "floral" */
  theme?: 'pirate' | 'space' | 'floral';
  /** The birthday person's name (the hero). */
  name?: string;
  /** The personal message. */
  message?: string;
  /** Optional human-readable date, e.g. "8 de junio". */
  date?: string;
  /** Optional signature ("de parte de..."). */
  fromName?: string;
  /** Small eyebrow above the name. @default "¡Feliz cumpleaños!" */
  eyebrow?: string;
  /** Fire the confetti burst on mount. @default true */
  celebrate?: boolean;
  /** Fill its parent (no rounded corners) — for a full-screen greeting. @default false */
  fullBleed?: boolean;
  style?: CSSProperties;
}

export function GreetingCard(props: GreetingCardProps): JSX.Element;
