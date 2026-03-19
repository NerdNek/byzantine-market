/**
 * Root App component for Byzantine Market.
 * Provides the router context for the entire application.
 * @module App
 */

import { RouterProvider } from 'react-router-dom';
import { router } from './router';

/**
 * Root application component.
 * @returns Application with router provider
 */
export function App(): JSX.Element {
  return <RouterProvider router={router} />;
}
