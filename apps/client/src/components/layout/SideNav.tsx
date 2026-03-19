/**
 * SideNav component — fixed sidebar navigation on desktop.
 * Shows INTEL_STREAM label, nav links, and emergency lockdown.
 * @module components/layout/SideNav
 */

import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../constants';

/** SideNav width uses var(--sidebar-width) from design tokens */
export function SideNav(): JSX.Element {
  return (
    <aside
      id="sidenav"
      className="fixed left-0 top-topbar bottom-0 z-40 hidden md:flex flex-col bg-bg-base terminal-border border-l-0 border-b-0"
      style={{ width: 'var(--sidebar-width)' }}
    >
      {/* Stream Label */}
      <div className="px-3 py-3 border-b border-border-primary/15">
        <span className="text-text-dim text-xs tracking-widest">
          INTEL_STREAM
        </span>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col gap-1 p-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }): string =>
              `flex items-center gap-2 px-3 py-2 text-xs transition-colors flicker-hover ${
                isActive
                  ? 'bg-bg-surface-high text-green phosphor-glow'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface'
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Emergency Lockdown */}
      <div className="p-2 border-t border-border-primary/15">
        <button
          id="emergency-lockdown-btn"
          type="button"
          className="w-full px-3 py-2 text-xs bg-error-container text-error-text flicker-hover terminal-border transition-colors hover:bg-error"
        >
          ⚠ EMERGENCY_LOCKDOWN
        </button>
      </div>
    </aside>
  );
}
