import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  light?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({ eyebrow, title, lead, align = "start", light = false, className = "", as = "h2" }: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={`section-heading ${align === "center" ? "section-heading--center" : ""} ${light ? "section-heading--light" : ""} ${className}`}>
      {eyebrow && (
        <p className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Heading className="section-heading__title">{title}</Heading>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </div>
  );
}
