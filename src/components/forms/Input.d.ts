import { ReactNode, CSSProperties, InputHTMLAttributes } from 'react';

/**
 * Labeled text field. Sentence-case labels phrased as friendly questions
 * ("¿Quién cumple años?"). Mark non-required fields with `optional`.
 *
 * @startingPoint section="Forms" subtitle="Labeled text field with helper / error" viewport="700x180"
 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'style'> {
  label?: string;
  /** Helper text under the field. */
  helper?: string;
  /** Error message — turns the field red and sets aria-invalid. */
  error?: string;
  /** Shows a subtle "opcional" tag next to the label. @default false */
  optional?: boolean;
  /** Leading icon element. */
  icon?: ReactNode;
  style?: CSSProperties;
}

export function Input(props: InputProps): JSX.Element;
