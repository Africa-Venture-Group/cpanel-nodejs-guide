"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Info,
  Lightbulb,
} from "lucide-react";
import type {
  CalloutVariant,
  ContentBlock,
  GuideChapter,
  GuideModule,
  InlineSegment,
  Locale,
} from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { GuideCodeBlock } from "./guide-code-block";
import { GuideFigure } from "./guide-figure";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function renderSegments(segments: InlineSegment[]) {
  return segments.map((seg, idx) => {
    switch (seg.type) {
      case "bold":
        return (
          <strong key={idx} className="font-medium text-foreground">
            {seg.text}
          </strong>
        );
      case "code":
        return (
          <code
            key={idx}
            className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[12.5px] text-primary"
          >
            {seg.text}
          </code>
        );
      case "uiPath":
        return (
          <span
            key={idx}
            className="inline-flex flex-wrap items-center gap-1 rounded border border-border bg-surface px-1.5 py-0.5 text-[12.5px] font-medium text-foreground"
          >
            {seg.parts.map((part, pIdx) => (
              <span key={pIdx} className="inline-flex items-center gap-1">
                {pIdx > 0 && (
                  <span className="text-primary" aria-hidden="true">
                    ‣
                  </span>
                )}
                <span>{part}</span>
              </span>
            ))}
          </span>
        );
      case "uiButton":
        return (
          <span
            key={idx}
            className="inline-flex items-center rounded border border-border bg-background px-1.5 py-0.5 text-[12.5px] font-medium text-primary"
          >
            {seg.label}
          </span>
        );
      case "uiField":
        return (
          <span
            key={idx}
            className="inline-flex items-center rounded border border-border bg-surface px-1.5 py-0.5 text-[12.5px] text-foreground"
          >
            {seg.label}
          </span>
        );
      case "link":
        return (
          <Link
            key={idx}
            href={seg.href}
            className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            {seg.label}
          </Link>
        );
      default:
        return <span key={idx}>{seg.text}</span>;
    }
  });
}

function getCalloutStyle(variant: CalloutVariant, locale: Locale) {
  const labels = UI_LABELS[locale];
  if (variant === "important") {
    return {
      container: "border-warning-border bg-warning-tint",
      title: "text-warning",
      icon: AlertTriangle,
      label: labels.calloutImportant,
    };
  }
  if (variant === "tip") {
    return {
      container: "border-border bg-accent-tint/60",
      title: "text-accent",
      icon: Lightbulb,
      label: labels.calloutTip,
    };
  }
  return {
    container: "border-border bg-primary-tint/70",
    title: "text-primary",
    icon: Info,
    label: labels.calloutNote,
  };
}

function renderBlock(block: ContentBlock, idx: number, locale: Locale) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={idx} className="text-[15px] leading-relaxed text-muted-foreground">
          {renderSegments(block.segments)}
        </p>
      );

    case "steps":
      return (
        <ol key={idx} className="space-y-3 pl-0">
          {block.items.map((item, sIdx) => (
            <li key={sIdx} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-tint text-xs font-medium text-primary">
                {sIdx + 1}
              </span>
              <span className="min-w-0 flex-1">{renderSegments(item)}</span>
            </li>
          ))}
        </ol>
      );

    case "bullets":
      return (
        <ul key={idx} className="space-y-2.5 pl-5 text-[15px] leading-relaxed text-muted-foreground list-disc marker:text-primary">
          {block.items.map((item, bIdx) => (
            <li key={bIdx}>{renderSegments(item)}</li>
          ))}
        </ul>
      );

    case "code":
      return (
        <GuideCodeBlock
          key={idx}
          code={block.code}
          filename={block.filename}
          language={block.language}
          caption={block.caption}
          locale={locale}
        />
      );

    case "callout": {
      const style = getCalloutStyle(block.variant, locale);
      const Icon = style.icon;
      return (
        <aside
          key={idx}
          data-guide-callout
          aria-label={style.label}
          className={cn("rounded-lg border p-4 sm:p-5", style.container)}
        >
          <p
            className={cn(
              "mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[1.2px]",
              style.title
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span>{block.title || style.label}</span>
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {renderSegments(block.segments)}
          </p>
        </aside>
      );
    }

    case "table":
      return (
        <div key={idx} className="overflow-x-auto rounded-lg border border-border bg-background">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface">
                {block.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-2.5 text-xs font-medium uppercase tracking-wide text-muted-foreground"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 align-top text-muted-foreground"
                    >
                      {renderSegments(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && (
            <p className="border-t border-border bg-surface px-4 py-2 text-xs text-muted-foreground">
              {block.caption}
            </p>
          )}
        </div>
      );

    case "tree":
      return (
        <div key={idx} className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-muted/70 px-4 py-2 text-xs font-mono font-medium text-foreground">
            {block.title}
          </div>
          <ul className="divide-y divide-border font-mono text-[13px]">
            {block.lines.map((line, lIdx) => (
              <li
                key={lIdx}
                className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span
                  className={cn(
                    "font-medium",
                    line.highlight === "secret"
                      ? "text-warning"
                      : line.highlight === "generated"
                      ? "text-accent"
                      : "text-primary"
                  )}
                >
                  {line.path}
                </span>
                <span className="font-sans text-xs text-muted-foreground sm:text-right">
                  {line.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "figure":
      return (
        <GuideFigure
          key={idx}
          captureId={block.captureId}
          src={block.src}
          alt={block.alt}
          caption={block.caption}
          screenTitle={block.screenTitle}
          captureInstructions={block.captureInstructions}
          annotations={block.annotations}
          locale={locale}
        />
      );
  }
}

interface FlatChapterRef {
  moduleSlug: string;
  moduleTitle: string;
  chapter: GuideChapter;
}

interface GuideContentProps {
  locale: Locale;
  modules: GuideModule[];
  currentModule: GuideModule;
  chapter: GuideChapter;
  prev: FlatChapterRef | null;
  next: FlatChapterRef | null;
}

export function GuideContent({
  locale,
  modules,
  currentModule,
  chapter,
  prev,
  next,
}: GuideContentProps) {
  const labels = UI_LABELS[locale];
  const homeHref = locale === "fr" ? "/" : "/en/";

  const relatedItems = (chapter.related ?? [])
    .map((ref) => {
      const m = modules.find((item) => item.slug === ref.moduleSlug);
      const c = m?.chapters.find((item) => item.slug === ref.chapterSlug);
      if (!m || !c) return null;
      return { moduleSlug: m.slug, chapterSlug: c.slug, title: c.title };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl space-y-8 pb-16">
      {/* Breadcrumb + Heading */}
      <div className="space-y-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href={homeHref} className="hover:text-primary">
            {labels.brand}
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-foreground">{currentModule.title}</span>
        </nav>

        <h1 className="text-3xl font-medium tracking-tight text-primary">
          {chapter.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground">
          {chapter.summary}
        </p>

        <Separator />
      </div>

      {/* Intro */}
      {chapter.intro.length > 0 && (
        <div className="space-y-4">
          {chapter.intro.map((segments, idx) => (
            <p key={idx} className="text-[15px] leading-relaxed text-muted-foreground">
              {renderSegments(segments)}
            </p>
          ))}
        </div>
      )}

      {/* Sections */}
      {chapter.sections.map((section) => (
        <section key={section.id} className="space-y-5 pt-2">
          <h2
            id={section.id}
            className="scroll-mt-24 border-b border-border pb-2 text-xl font-medium tracking-tight text-primary"
          >
            {section.heading}
          </h2>
          <div className="space-y-5">
            {section.blocks.map((block, bIdx) => renderBlock(block, bIdx, locale))}
          </div>
        </section>
      ))}

      {/* Related links */}
      {relatedItems.length > 0 && (
        <section className="space-y-3 border-t border-border pt-6">
          <p className="text-[11px] font-medium uppercase tracking-[1.5px] text-muted-foreground">
            {labels.relatedTitle}
          </p>
          <ul className="space-y-2">
            {relatedItems.map((item) => (
              <li key={`${item.moduleSlug}/${item.chapterSlug}`}>
                <Link
                  href={`/${locale}/${item.moduleSlug}/${item.chapterSlug}/`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover"
                >
                  <ArrowRight className="size-3.5" />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Previous / Next */}
      <nav
        aria-label="Pagination"
        className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center"
      >
        <div>
          {prev && (
            <Link
              href={`/${locale}/${prev.moduleSlug}/${prev.chapter.slug}/`}
              className="group inline-flex flex-col gap-0.5 text-left"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                {labels.prevLabel}
              </span>
              <span className="text-sm font-medium text-primary group-hover:text-primary-hover">
                {prev.chapter.title}
              </span>
            </Link>
          )}
        </div>

        <div className="sm:text-right">
          {next && (
            <Link
              href={`/${locale}/${next.moduleSlug}/${next.chapter.slug}/`}
              className="group inline-flex flex-col items-start gap-0.5 sm:items-end"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                {labels.nextLabel}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm font-medium text-primary group-hover:text-primary-hover">
                {next.chapter.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
