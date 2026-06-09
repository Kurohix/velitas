import { CSSProperties } from 'react';

/**
 * A selectable tile in the visual template (plantilla) picker. Renders a live
 * mini-preview from the theme's own tokens. Group several in a
 * role="radiogroup" grid; exactly one selected.
 *
 * @startingPoint section="Velitas" subtitle="Visual template selector tile" viewport="700x220"
 */
export interface TemplateCardProps {
  /** Theme scope this tile previews. */
  theme: 'pirate' | 'space' | 'floral';
  /** Display name, e.g. "Aventura pirata". */
  name: string;
  /** Short one-liner under the name. */
  tagline?: string;
  selected?: boolean;
  onSelect?: () => void;
  style?: CSSProperties;
}

export function TemplateCard(props: TemplateCardProps): JSX.Element;
