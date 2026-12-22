"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Menu,
  Printer,
  Search,
  X,
} from "lucide-react";
import type { GuideDocument, Locale } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { useGuideSearch } from "@/hooks/use-guide-search";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GuideHeaderProps {
  doc: GuideDocument;
  activeModuleSlug?: string;
  activeChapterSlug?: string;
  showPrint?: boolean;
  onOpenMobileMenu?: () => void;
}

export function GuideHeader({
  doc,
  activeModuleSlug,
  activeChapterSlug,
  showPrint = false,
  onOpenMobileMenu,
}: GuideHeaderProps) {
  const locale = doc.locale;
  const labels = UI_LABELS[locale];
  const search = useGuideSearch(doc);

  const homeHref = locale === "fr" ? "/" : "/en/";
  const targetLocale: Locale = locale === "fr" ? "en" : "fr";
  const switchHref =
    activeModuleSlug && activeChapterSlug
      ? `/${targetLocale}/${activeModuleSlug}/${activeChapterSlug}/`
      : targetLocale === "fr"
      ? "/"
      : "/en/";

  const buildResultHref = (
    moduleSlug: string,
    chapterSlug: string,
    sectionId?: string
  ) => {
    const base = `/${locale}/${moduleSlug}/${chapterSlug}/`;
    return sectionId ? `${base}#${sectionId}` : base;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: mobile menu + brand link */}
        <div className="flex shrink-0 items-center gap-2">
          {onOpenMobileMenu && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onOpenMobileMenu}
              aria-label={labels.openMenu}
              className="lg:hidden"
            >
              <Menu className="size-4" />
            </Button>
          )}
          <Link
            href={homeHref}
            className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <BookOpen className="size-4 shrink-0" />
            <span className="hidden sm:inline">{labels.brand}</span>
          </Link>
        </div>

        {/* Center: instant search */}
        <div ref={search.containerRef} className="relative w-full max-w-md">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <input
              ref={search.inputRef}
              type="search"
              value={search.query}
              onChange={(e) => search.setQuery(e.target.value)}
              onFocus={() => {
                if (search.query.trim().length > 0) search.setIsOpen(true);
              }}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
              className="h-9 w-full rounded-full border border-input bg-surface pl-9 pr-16 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
            {search.query ? (
              <button
                type="button"
                onClick={search.clear}
                aria-label={labels.clearSearch}
                className="absolute right-2.5 rounded p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 hidden rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">
                Ctrl K
              </kbd>
            )}
          </div>

          {search.isOpen && search.query.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-11 z-50 max-h-96 overflow-y-auto rounded-lg border border-border bg-popover p-1.5 shadow-sm">
              {search.results.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  {labels.searchEmpty}
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {search.results.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={buildResultHref(
                          item.moduleSlug,
                          item.chapterSlug,
                          item.sectionId
                        )}
                        onClick={() => search.setIsOpen(false)}
                        className="group flex items-start justify-between gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-primary-tint"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[11px] font-medium text-muted-foreground">
                            {item.moduleTitle}
                          </p>
                          <p className="truncate text-sm font-medium text-primary">
                            {item.chapterTitle}
                            {item.sectionHeading ? ` — ${item.sectionHeading}` : ""}
                          </p>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            {item.snippet}
                          </p>
                        </div>
                        <ArrowRight className="mt-2 size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right: FR/EN toggle + print */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="inline-flex items-center rounded-md border border-border bg-surface p-0.5 text-xs">
            <Link
              href={locale === "fr" ? "#" : switchHref}
              aria-current={locale === "fr" ? "page" : undefined}
              className={cn(
                "rounded px-2 py-1 font-medium transition-colors",
                locale === "fr"
                  ? "bg-background text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              FR
            </Link>
            <Link
              href={locale === "en" ? "#" : switchHref}
              aria-current={locale === "en" ? "page" : undefined}
              className={cn(
                "rounded px-2 py-1 font-medium transition-colors",
                locale === "en"
                  ? "bg-background text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              EN
            </Link>
          </div>

          {showPrint && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              data-guide-no-print
              className="hidden h-8 gap-1.5 text-xs sm:inline-flex"
            >
              <Printer className="size-3.5" />
              <span>{labels.print}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
