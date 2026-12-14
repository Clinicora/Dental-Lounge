import { clinic } from "../content/clinic";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { whatsappUrl } from "../i18n/types";
import { site } from "../content/site.config";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  const tr = useTr();

  return (
    <a
      href={whatsappUrl(tr(clinic.whatsappMessage))}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label={tr({ ar: `راسل ${site.identity.nameAr} على واتساب`, en: `Message ${site.identity.name} on WhatsApp` })}
    >
      <span className="wa-fab__pulse" aria-hidden="true" />
      <WhatsAppIcon width={26} height={26} />
      <span className="wa-fab__label">{tr(ui.whatsappShort)}</span>
    </a>
  );
}
