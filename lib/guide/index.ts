import { GUIDE_EN } from "./content-en";
import { GUIDE_FR } from "./content-fr";
import type { GuideChapter, GuideDocument, GuideModule, Locale } from "./types";

export function getDocument(locale: Locale): GuideDocument {
  return locale === "en" ? GUIDE_EN : GUIDE_FR;
}

export interface ChapterContext {
  doc: GuideDocument;
  currentModule: GuideModule;
  chapter: GuideChapter;
  prev: { moduleSlug: string; moduleTitle: string; chapter: GuideChapter } | null;
  next: { moduleSlug: string; moduleTitle: string; chapter: GuideChapter } | null;
}

export function getChapterContext(
  locale: Locale,
  moduleSlug: string,
  chapterSlug: string
): ChapterContext | null {
  const doc = getDocument(locale);
  const flat = doc.modules.flatMap((mod) =>
    mod.chapters.map((chapter) => ({
      moduleSlug: mod.slug,
      moduleTitle: mod.title,
      chapter,
    }))
  );

  const index = flat.findIndex(
    (entry) =>
      entry.moduleSlug === moduleSlug && entry.chapter.slug === chapterSlug
  );

  if (index === -1) return null;

  const currentModule = doc.modules.find((m) => m.slug === moduleSlug)!;

  return {
    doc,
    currentModule,
    chapter: flat[index].chapter,
    prev: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
  };
}

export function getAllStaticParams(locale: Locale) {
  const doc = getDocument(locale);
  return doc.modules.flatMap((mod) =>
    mod.chapters.map((chapter) => ({
      module: mod.slug,
      chapter: chapter.slug,
    }))
  );
}
