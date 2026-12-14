import { Outlet } from "@tanstack/react-router";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";
import { WhatsAppFab } from "./WhatsAppFab";

export function SiteLayout() {
  const tr = useTr();

  return (
    <>
      <a href="#main-content" className="skip-link">{tr(ui.skipToContent)}</a>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <ScrollToTop />
    </>
  );
}
