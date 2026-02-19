import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SolarHeatingPage from './pages/SolarHeatingPage';
import SolarCellsPage from './pages/SolarCellsPage';
import HydropowerPage from './pages/HydropowerPage';
import WindPowerPage from './pages/WindPowerPage';
import ComparisonPage from './pages/ComparisonPage';
import ConclusionPage from './pages/ConclusionPage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const solarHeatingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/solar-heating',
  component: SolarHeatingPage,
});

const solarCellsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/solar-cells',
  component: SolarCellsPage,
});

const hydropowerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hydropower',
  component: HydropowerPage,
});

const windPowerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/wind-power',
  component: WindPowerPage,
});

const comparisonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/comparison',
  component: ComparisonPage,
});

const conclusionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/conclusion',
  component: ConclusionPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  solarHeatingRoute,
  solarCellsRoute,
  hydropowerRoute,
  windPowerRoute,
  comparisonRoute,
  conclusionRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
