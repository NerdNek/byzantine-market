/**
 * React Router configuration for Byzantine Market.
 * Defines the three main routes within the AppShell layout.
 * @module router
 */

import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './views/DashboardView';
import { IntelView } from './views/IntelView';
import { ScenariosView } from './views/ScenariosView';

/** Application router with AppShell as the root layout */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardView /> },
      { path: 'intel', element: <IntelView /> },
      { path: 'scenarios', element: <ScenariosView /> },
    ],
  },
]);
