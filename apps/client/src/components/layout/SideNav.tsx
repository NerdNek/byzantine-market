/**
 * SideNav — navigation sidebar with emergency lockdown wired to store.
 * @module components/layout/SideNav
 */

import { NavLink } from 'react-router-dom';
import { useGameStore } from '../../stores/gameStore';

/** Navigation items */
const NAV_ITEMS = [
  { to: '/dashboard', icon: 'grid_view', label: 'SECTOR_MAP' },
  { to: '/intel', icon: 'bar_chart', label: 'MARKET_CHARTS' },
  { to: '/scenarios', icon: 'grid_on', label: 'SCENARIO_SEL' },
] as const;

/**
 * Side navigation with emergency lockdown control.
 * @returns SideNav element
 */
export function SideNav(): JSX.Element {
  const setPolicy = useGameStore((s) => s.setPolicy);
  const lockdownActive = useGameStore((s) => s.localPolicy.lockdownActive);

  return (
    <nav
      id="sidenav"
      className="fixed top-10 left-0 bottom-0 z-40 hidden md:flex flex-col justify-between py-4 px-3"
      style={{
        width: 'var(--sidebar-width)',
        background: 'var(--bg-base)',
        borderRight: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {/* Top */}
      <div>
        {/* INTEL_STREAM header */}
        <div className="flex items-center gap-2 mb-1 px-1">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--color-green)' }} />
          <span className="font-bold tracking-widest phosphor-glow" style={{ fontSize: '0.75rem', color: 'var(--color-green)' }}>
            INTEL_STREAM
          </span>
        </div>
        <div className="px-1 mb-5" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          ENCRYPTED_LINK_ACTIVE
        </div>

        {/* Nav items */}
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }): string =>
                `flex items-center gap-2 px-3 py-2 transition-colors ${
                  isActive ? 'font-bold' : 'hover:bg-[rgba(42,42,42,0.3)]'
                }`
              }
              style={({ isActive }): React.CSSProperties => ({
                fontSize: '0.75rem',
                color: isActive ? '#003a02' : 'var(--text-dim)',
                background: isActive ? 'var(--color-green)' : 'transparent',
              })}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="space-y-2">
        {/* Emergency Lockdown */}
        <button
          id="emergency-lockdown-btn"
          type="button"
          onClick={(): void => setPolicy({ lockdownActive: !lockdownActive })}
          className={`w-full flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors ${
            lockdownActive ? 'animate-pulse' : 'flicker-hover'
          }`}
          style={{
            fontSize: '0.6875rem',
            fontWeight: 'bold',
            color: lockdownActive ? '#003a02' : 'var(--color-amber)',
            background: lockdownActive ? 'var(--color-amber)' : 'transparent',
            border: lockdownActive
              ? '1px solid var(--color-amber)'
              : '1px solid rgba(253,175,0,0.3)',
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
            {lockdownActive ? 'lock' : 'warning'}
          </span>
          {lockdownActive ? 'LOCKDOWN ACTIVE' : 'EMERGENCY_LOCKDOWN'}
        </button>

        {/* Utility links */}
        <div className="space-y-1">
          <div
            className="flex items-center gap-2 px-3 py-1 cursor-pointer hover:bg-[rgba(42,42,42,0.3)]"
            style={{ fontSize: '0.6875rem', color: 'var(--text-dim)' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>terminal</span>
            SYSTEM_LOG
          </div>
          <div
            className="flex items-center gap-2 px-3 py-1 cursor-pointer hover:bg-[rgba(42,42,42,0.3)]"
            style={{ fontSize: '0.6875rem', color: 'var(--text-dim)' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>cell_tower</span>
            SIGNAL_STRENGTH
          </div>
        </div>
      </div>
    </nav>
  );
}
