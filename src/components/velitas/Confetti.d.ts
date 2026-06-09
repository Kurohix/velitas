/**
 * One-shot festive confetti burst that reads the active theme's
 * --t-confetti-* colors. Decorative (aria-hidden). Respects
 * prefers-reduced-motion. Place inside a position:relative container.
 */
export interface ConfettiProps {
  /** Number of pieces. @default 36 */
  count?: number;
  /** Vertical origin as % of container height. @default 18 */
  originY?: number;
  /** Play the fall animation. @default true */
  play?: boolean;
  /** Seed for deterministic layout (vary per re-trigger). @default 1 */
  seed?: number;
}

export function Confetti(props: ConfettiProps): JSX.Element;
