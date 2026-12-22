"use client";

import { X } from "lucide-react";
import { useState } from "react";
import type { GuideChapter, GuideDocument, GuideModule } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { Button } from "@/components/ui/button";
import { GuideHeader } from "./guide-header";
import { GuideSidebar } from "./guide-sidebar";
import { GuideContent } from "./guide-content";
import { GuideToc } from "./guide-toc";

interface FlatChapterRef {
  moduleSlug: string;
  moduleTitle: string;
  chapter: GuideChapter;
}

interface GuideShellProps {
  doc: GuideDocument;
  currentModule: GuideModule;
  chapter: GuideChapter;
  prev: FlatChapterRef | null;
  next: FlatChapterRef | null;
}

export function GuideShell({
  doc,
  currentModule,
  chapter,
  prev,
  next,
}: GuideShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = UI_LABELS[doc.locale];

  return (
    <div className="min-h-screen bg-background">
      <GuideHeader
        doc={doc}
        activeModuleSlug={currentModule.slug}
        activeChapterSlug={chapter.slug}
        showPrint
        onOpenMobileMenu={() => setMobileOpen(true)}
      />

      <div className="mx-auto flex max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:py-10">
        <aside
          data-guide-sidebar
          className="hidden w-64 shrink-0 lg:block"
        >
          <div className="sticky top-14 h-[calc(100vh-3.5rem)]">
            <GuideSidebar
              modules={doc.modules}
              locale={doc.locale}
              activeModuleSlug={currentModule.slug}
              activeChapterSlug={chapter.slug}
            />
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 justify-between gap-10">
          <GuideContent
            locale={doc.locale}
            modules={doc.modules}
            currentModule={currentModule}
            chapter={chapter}
            prev={prev}
            next={next}
          />
          <GuideToc sections={chapter.sections} locale={doc.locale} />
        </main>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/25 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-border bg-background">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <span className="text-sm font-medium text-primary">{labels.brand}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
                aria-label={labels.closeMenu}
              >
                <X className="size-4" />
              </Button>
            </div>
            <div className="min-h-0 flex-1 px-2">
              <GuideSidebar
                modules={doc.modules}
                locale={doc.locale}
                activeModuleSlug={currentModule.slug}
                activeChapterSlug={chapter.slug}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
