import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { SiteLayout } from "./components/SiteLayout";
import { AboutPage } from "./pages/AboutPage";
import { BookPage } from "./pages/BookPage";
import { ContactPage } from "./pages/ContactPage";
import { DentistsPage } from "./pages/DentistsPage";
import { FaqPage } from "./pages/FaqPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ServicesPage } from "./pages/ServicesPage";

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
});

const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/about", component: AboutPage });
const dentistsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/dentists", component: DentistsPage });
const servicesRoute = createRoute({ getParentRoute: () => rootRoute, path: "/services", component: ServicesPage });
const serviceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/$slug",
  component: ServiceDetailPage,
});
const faqRoute = createRoute({ getParentRoute: () => rootRoute, path: "/faq", component: FaqPage });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: "/contact", component: ContactPage });
const bookRoute = createRoute({ getParentRoute: () => rootRoute, path: "/book", component: BookPage });
const notFoundRoute = createRoute({ getParentRoute: () => rootRoute, path: "/404", component: NotFoundPage });

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  dentistsRoute,
  servicesRoute,
  serviceDetailRoute,
  faqRoute,
  contactRoute,
  bookRoute,
  notFoundRoute,
]);

export const router = createRouter({ routeTree, defaultPreload: "intent", scrollRestoration: false });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
