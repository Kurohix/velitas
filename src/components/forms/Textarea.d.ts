import { CSSProperties, TextareaHTMLAttributes } from 'react';

/**
 * Labeled multi-line field for the greeting message. Pass `maxLength` to show
 * a live counter that turns amber near the limit.
 */
export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'style'> {
  label?: string;
  helper?: string;
  error?: string;
  optional?: boolean;
  style?: CSSProperties;
}

export function Textarea(props: TextareaProps): JSX.Element;
