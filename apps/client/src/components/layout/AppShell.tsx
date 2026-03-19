/**
 * AppShell component — root layout shell wrapping all screens.
 * Provides TopBar, SideNav, MobileNav, and CRT overlays.
 * @module components/layout/AppShell
 */

import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar';
import { SideNav } from './SideNav';
import { MobileNav } from './MobileNav';
import { ScanlineOverlay } from './ScanlineOverlay';
import { GlitchAlert } from '../shared/GlitchAlert';

/** AppShell renders the shared layout around the active route */
export function AppShell(): JSX.Element {
  return (
    <div className="min-h-screen bg-bg-deepest text-text-primary">
      {/* CRT Overlays */}
      <ScanlineOverlay />

      {/* Navigation */}
      <TopBar />
      <SideNav />

      {/* Main Content Area */}
      <main
        id="main-content"
        className="pt-topbar md:pl-sidebar min-h-screen"
      >
        <Outlet />
      </main>

      {/* Mobile Nav */}
      <MobileNav />

      {/* Global Glitch Alert Badge */}
      <GlitchAlert />
    </div>
  );
}
