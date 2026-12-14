import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "../content/faqs";
import { useTr } from "../i18n/useLanguage";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpen?: string;
  light?: boolean;
}

export function FaqAccordion({ items, defaultOpen, light = false }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen ?? null);
  const baseId = useId();
  const tr = useTr();

  return (
    <div className={`faq-accordion ${light ? "faq-accordion--light" : ""}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.id}>
            <h3 className="faq-item__heading">
              <button
                id={buttonId}
                type="button"
                className="faq-item__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{tr(item.q)}</span>
                <span className="faq-item__icon" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-item__panel"
              aria-hidden={!isOpen}
            >
              <div className="faq-item__panel-inner">
                <p>{tr(item.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
