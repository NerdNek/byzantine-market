/**
 * MobileNav component — fixed bottom navigation bar for mobile screens.
 * Shows PATROL, BAILOUT, and LOCKDOWN quick actions.
 * @module components/layout/MobileNav
 */

export function MobileNav(): JSX.Element {
  return (
    <nav
      id="mobile-nav"
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around bg-bg-base terminal-border border-b-0 border-x-0 py-2"
    >
      <button
        type="button"
        className="flex flex-col items-center gap-1 text-xs text-green phosphor-glow flicker-hover px-4 py-1"
      >
        <span>◈</span>
        <span>PATROL</span>
      </button>
      <button
        type="button"
        className="flex flex-col items-center gap-1 text-xs text-amber phosphor-glow flicker-hover px-4 py-1"
      >
        <span>◆</span>
        <span>BAILOUT</span>
      </button>
      <button
        type="button"
        className="flex flex-col items-center gap-1 text-xs text-error-text phosphor-glow flicker-hover px-4 py-1"
      >
        <span>⚠</span>
        <span>LOCKDOWN</span>
      </button>
    </nav>
  );
}
