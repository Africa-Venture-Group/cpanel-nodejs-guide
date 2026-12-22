"use client";

import Link from "next/link";
import {
  Activity,
  ChevronDown,
  GitBranch,
  Server,
  Upload,
  Wrench,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { GuideModule, Locale, ModuleIconName } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ModuleIconName, typeof Server> = {
  server: Server,
  zap: Zap,
  upload: Upload,
  "git-branch": GitBranch,
  wrench: Wrench,
  activity: Activity,
};

export function ModuleIcon({
  name,
  className,
}: {
  name: ModuleIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={1.75} />;
}

interface GuideSidebarProps {
  modules: GuideModule[];
  locale: Locale;
  activeModuleSlug: string;
  activeChapterSlug: string;
  onNavigate?: () => void;
}

export function GuideSidebar({
  modules,
  locale,
  activeModuleSlug,
  activeChapterSlug,
  onNavigate,
}: GuideSidebarProps) {
  const labels = UI_LABELS[locale];
  const [openSlugs, setOpenSlugs] = useState<string[]>(() =>
    modules
      .filter((m) => m.slug === activeModuleSlug || m.status === "ready")
      .map((m) => m.slug)
  );

  const toggle = (slug: string) => {
    setOpenSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  return (
    <nav aria-label="Modules" className="h-full overflow-y-auto pb-10 pr-2 pt-6">
      <ul className="space-y-4">
        {modules.map((mod) => {
          const isOpen = openSlugs.includes(mod.slug);
          const isActiveModule = mod.slug === activeModuleSlug;

          return (
            <li key={mod.slug} className="space-y-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(mod.slug)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium transition-colors",
                  isActiveModule
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <ModuleIcon
                    name={mod.icon}
                    className={cn(
                      "size-4 shrink-0",
                      isActiveModule ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span className="truncate">{mod.title}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "size-3.5 shrink-0 text-muted-foreground transition-transform",
                    !isOpen && "-rotate-90"
                  )}
                />
              </button>

              {isOpen && (
                <ul className="space-y-0.5 pl-6">
                  {mod.chapters.map((chapter) => {
                    const isActive =
                      isActiveModule && chapter.slug === activeChapterSlug;
                    return (
                      <li key={chapter.slug}>
                        <Link
                          href={`/${locale}/${mod.slug}/${chapter.slug}/`}
                          onClick={onNavigate}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                            isActive
                              ? "bg-primary-tint font-medium text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <span className="leading-snug">{chapter.title}</span>
                          {chapter.status === "draft" && (
                            <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                              {labels.comingSoonBadge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
