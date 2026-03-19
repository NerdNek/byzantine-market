/**
 * MobileNav — fixed bottom navigation bar for mobile screens.
 * Shows PATROL, BAILOUT, and LOCKDOWN quick actions.
 * @module components/layout/MobileNav
 */

import { useState } from 'react';

/** Mobile nav item shape */
interface MobileNavItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
}

/** Mobile nav items */
const MOBILE_ITEMS: readonly MobileNavItem[] = [
  { id: 'patrol', label: 'PATROL', icon: 'shield' },
  { id: 'bailout', label: 'BAILOUT', icon: 'account_balance' },
  { id: 'lockdown', label: 'LOCKDOWN', icon: 'lock' },
] as const;

/**
 * Fixed bottom nav for mobile — three equal action buttons.
 * @returns MobileNav element (hidden on md+)
 */
export function MobileNav(): JSX.Element {
  const [active, setActive] = useState<string | null>(null);

  return (
    <nav
      id="mobile-nav"
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden"
      style={{
        height: '3rem',
        background: 'var(--bg-surface-low)',
        borderTop: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {MOBILE_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={(): void => setActive(isActive ? null : item.id)}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 uppercase font-mono font-bold transition-colors"
            style={{
              fontSize: '0.625rem',
              background: isActive ? 'var(--color-amber)' : 'transparent',
              color: isActive ? 'var(--bg-base)' : 'rgba(253,175,0,0.6)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
