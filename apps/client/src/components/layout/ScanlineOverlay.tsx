/**
 * ScanlineOverlay — renders CRT scanline and vignette effects.
 * These overlays sit as top-level siblings, not wrapping content.
 * @module components/layout/ScanlineOverlay
 */

/**
 * Fixed CRT scanline + vignette overlays.
 * pointer-events: none so they don't block interaction.
 * @returns Two fixed overlay divs
 */
export function ScanlineOverlay(): JSX.Element {
  return (
    <>
      <div className="scanline-overlay" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />
    </>
  );
}
