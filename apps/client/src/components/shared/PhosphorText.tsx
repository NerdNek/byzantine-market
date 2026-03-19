/**
 * PhosphorText component — renders text with CRT phosphor glow effect.
 * @module components/shared/PhosphorText
 */

interface PhosphorTextProps {
  readonly children: React.ReactNode;
  readonly as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';
  readonly className?: string;
  readonly color?: 'green' | 'amber' | 'error';
}

/** Color class mapping for phosphor variants */
const COLOR_MAP: Record<string, string> = {
  green: 'text-green',
  amber: 'text-amber',
  error: 'text-error-text',
} as const;

/**
 * Renders text with the signature phosphor glow effect.
 * @param props - Component props
 * @returns Glowing text element
 */
export function PhosphorText({
  children,
  as: Tag = 'span',
  className = '',
  color = 'green',
}: PhosphorTextProps): JSX.Element {
  return (
    <Tag className={`phosphor-glow ${COLOR_MAP[color]} ${className}`}>
      {children}
    </Tag>
  );
}
