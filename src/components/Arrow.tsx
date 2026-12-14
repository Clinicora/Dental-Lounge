import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/useLanguage";

export function DirArrow({ size = 18 }: { size?: number }) {
  const { isRTL } = useLanguage();
  const Icon = isRTL ? ArrowLeft : ArrowRight;
  return <Icon size={size} strokeWidth={2.1} aria-hidden="true" />;
}
