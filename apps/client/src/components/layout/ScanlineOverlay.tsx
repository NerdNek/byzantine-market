/**
 * ScanlineOverlay component — renders CRT scanline and vignette effects.
 * These overlays sit above all content but pass through pointer events.
 * @module components/layout/ScanlineOverlay
 */

export function ScanlineOverlay(): JSX.Element {
  return (
    <>
      <div className="scanline-overlay" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />
    </>
  );
}
