import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GuideDocument } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { GuideHeader } from "./guide-header";
import { ModuleIcon } from "./guide-sidebar";

interface GuideIndexProps {
  doc: GuideDocument;
}

export function GuideIndex({ doc }: GuideIndexProps) {
  const labels = UI_LABELS[doc.locale];

  return (
    <div className="min-h-screen bg-background">
      <GuideHeader doc={doc} />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[2px] text-primary">
            {doc.kicker}
          </p>
          <h1 className="text-3xl font-medium tracking-tight text-primary sm:text-4xl">
            {doc.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {labels.homeKickerHint}{" "}
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-xs font-medium text-foreground">
              Ctrl K
            </kbd>{" "}
            {labels.homeKickerEnd}
          </p>
        </div>

        <hr className="my-10 border-border" />

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {doc.modules.map((mod) => (
            <section
              key={mod.slug}
              className="flex flex-col space-y-4 border-t border-border pt-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                  <ModuleIcon name={mod.icon} className="size-4" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-medium text-primary">
                      {mod.title}
                    </h2>
                    {mod.status === "coming-soon" && (
                      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        {labels.comingSoonBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {mod.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 pl-12">
                {mod.chapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <Link
                      href={`/${doc.locale}/${mod.slug}/${chapter.slug}/`}
                      className="group inline-flex items-start gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                    >
                      <ArrowRight className="mt-1 size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      <span>{chapter.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="mt-16 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>{labels.footerCopyright}</p>
          <p>
            <a
              href="https://github.com/Africa-Venture-Group/cpanel-nodejs-guide/tree/main/templates"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              {labels.templateNotice} →
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
