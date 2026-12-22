"use client";

import { useMemo } from "react";
import type { GuideSection, Locale } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { useActiveHeading } from "@/hooks/use-active-heading";
import { cn } from "@/lib/utils";

interface GuideTocProps {
  sections: GuideSection[];
  locale: Locale;
}

export function GuideToc({ sections, locale }: GuideTocProps) {
  const labels = UI_LABELS[locale];
  const ids = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeId = useActiveHeading(ids);

  if (sections.length === 0) return null;

  return (
    <aside
      data-guide-toc
      className="hidden w-52 shrink-0 xl:block"
      aria-label={labels.tocTitle}
    >
      <div className="sticky top-24 space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[1.5px] text-muted-foreground">
          {labels.tocTitle}
        </p>
        <ul className="space-y-2 border-l border-border">
          {sections.map((section) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={cn(
                    "-ml-px block border-l py-0.5 pl-3 text-xs leading-snug transition-colors",
                    isActive
                      ? "border-primary font-medium text-primary"
                      : "border-transparent text-muted-foreground hover:text-primary"
                  )}
                >
                  {section.heading}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
