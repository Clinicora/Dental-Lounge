import { Droplets, Sparkles, Stethoscope } from "lucide-react";
import type { ServiceIcon } from "../content/services";
import { ToothIcon } from "./icons";

export function ServiceGlyph({ icon }: { icon: ServiceIcon }) {
  switch (icon) {
    case "filling":
      return <ToothIcon width={22} height={22} />;
    case "deep":
      return <Stethoscope size={22} aria-hidden="true" />;
    case "clean":
      return <Droplets size={22} aria-hidden="true" />;
    case "crown":
      return <Sparkles size={22} aria-hidden="true" />;
    case "cosmetic":
      return <Sparkles size={22} aria-hidden="true" />;
  }
}
