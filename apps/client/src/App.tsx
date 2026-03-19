/**
 * Root App component for Byzantine Market.
 * RouterProvider only — no other wrappers.
 * @module App
 */

import { RouterProvider } from 'react-router-dom';
import { router } from './router';

/**
 * Root application component.
 * @returns RouterProvider wrapping the app
 */
export function App(): JSX.Element {
  return <RouterProvider router={router} />;
}
