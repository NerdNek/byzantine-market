/**
 * SideNav — fixed left sidebar navigation.
 * Shows INTEL_STREAM header with pulsing dot, nav items via NavLink,
 * and bottom section with EMERGENCY_LOCKDOWN + utility links.
 * @module components/layout/SideNav
 */

import { NavLink } from 'react-router-dom';

/** Nav item configuration */
const NAV_ITEMS = [
  { label: 'SECTOR_MAP', icon: 'map', path: '/dashboard' },
  { label: 'MARKET_CHARTS', icon: 'bar_chart', path: '/intel' },
  { label: 'SCENARIO_SEL', icon: 'settings_input_component', path: '/scenarios' },
] as const;

/**
 * Fixed sidebar with INTEL_STREAM header, nav links, and emergency controls.
 * @returns SideNav element
 */
export function SideNav(): JSX.Element {
  return (
    <aside
      id="sidenav"
      className="fixed left-0 bottom-0 z-40 hidden md:flex flex-col"
      style={{
        top: 'var(--topbar-height)',
        width: 'var(--sidebar-width)',
        background: 'var(--bg-deepest)',
        borderRight: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {/* INTEL_STREAM Header */}
      <div className="px-3 py-3" style={{ borderBottom: '1px solid rgba(60,75,54,0.15)' }}>
        <div className="flex items-center gap-2">
          {/* Pulsing green dot */}
          <span
            className="inline-block w-2 h-2 rounded-full animate-pulse"
            style={{ background: 'var(--color-green)' }}
          />
          <span className="font-bold text-xs" style={{ color: 'var(--color-green)' }}>
            INTEL_STREAM
          </span>
        </div>
        <div className="mt-1" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          ENCRYPTED_LINK_ACTIVE
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 flex flex-col gap-0.5 p-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }): string => {
              const base = 'flex items-center gap-2 px-3 py-2 text-xs uppercase font-mono transition-colors';
              if (isActive) {
                return `${base} font-bold`;
              }
              return `${base} flicker-hover`;
            }}
            style={({ isActive }): React.CSSProperties => ({
              background: isActive ? 'var(--color-green)' : 'transparent',
              color: isActive ? 'var(--bg-base)' : 'var(--text-dim)',
            })}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto p-2 flex flex-col gap-1" style={{ borderTop: '1px solid rgba(60,75,54,0.15)' }}>
        {/* Emergency Lockdown */}
        <button
          id="emergency-lockdown-btn"
          type="button"
          className="w-full px-3 py-2 font-bold uppercase flicker-hover transition-colors"
          style={{
            fontSize: '0.6rem',
            background: 'var(--color-error-container)',
            color: '#ffffff',
            border: 'none',
          }}
        >
          ⚠ EMERGENCY_LOCKDOWN
        </button>

        {/* Utility Links */}
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1 text-xs flicker-hover"
          style={{ color: 'var(--text-dim)' }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>terminal</span>
          <span>SYSTEM_LOG</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1 text-xs flicker-hover"
          style={{ color: 'var(--text-dim)' }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>signal_cellular_alt</span>
          <span>SIGNAL_STRENGTH</span>
        </button>
      </div>
    </aside>
  );
}
