/**
 * CursorBlink component — blinking terminal cursor indicator.
 * @module components/shared/CursorBlink
 */

interface CursorBlinkProps {
  readonly className?: string;
}

/**
 * Renders a blinking terminal cursor block.
 * @param props - Optional className override
 * @returns Blinking cursor element
 */
export function CursorBlink({ className = '' }: CursorBlinkProps): JSX.Element {
  return (
    <span
      className={`cursor-blink ${className}`}
      aria-hidden="true"
    />
  );
}
