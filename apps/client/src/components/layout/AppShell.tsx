/**
 * AppShell — root layout wrapping all screens.
 * Composes ScanlineOverlay, TopBar, SideNav, MobileNav,
 * the router Outlet, and a global glitch alert badge.
 * @module components/layout/AppShell
 */

import { Outlet } from 'react-router-dom';
import { ScanlineOverlay } from './ScanlineOverlay';
import { TopBar } from './TopBar';
import { SideNav } from './SideNav';
import { MobileNav } from './MobileNav';

/**
 * Root application shell layout.
 * @returns AppShell element
 */
export function AppShell(): JSX.Element {
  // TODO: wire to real game state from Zustand / WebSocket
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-deepest)', color: 'var(--text-primary)' }}>
      {/* CRT Overlays — top-level siblings, not wrapping */}
      <ScanlineOverlay />

      {/* Navigation */}
      <TopBar gameState={null} />
      <SideNav />

      {/* Main Content */}
      <main
        id="main-content"
        className="min-h-screen pb-12 md:pb-0"
        style={{
          marginLeft: 'var(--sidebar-width)',
          marginTop: 'var(--topbar-height)',
        }}
      >
        <Outlet />
      </main>

      {/* Mobile Nav */}
      <MobileNav />

      {/* Global Glitch Alert Badge */}
      <div
        id="glitch-alert-badge"
        className="fixed z-50 pointer-events-none"
        style={{
          bottom: '4rem',
          right: '1.5rem',
          opacity: 0.8,
          background: 'var(--color-error)',
          color: '#ffffff',
          fontSize: '0.65rem',
          padding: '0.375rem 0.75rem',
          borderLeft: '4px solid var(--color-error-container)',
          clipPath: 'polygon(0 0, 100% 0, 98% 100%, 2% 100%)',
        }}
      >
        <div className="flex items-center gap-1 font-mono uppercase">
          <span className="material-symbols-outlined animate-pulse" style={{ fontSize: '0.75rem' }}>
            warning
          </span>
          <span>UPLINK_STABILITY: 42%</span>
        </div>
      </div>
    </div>
  );
}
