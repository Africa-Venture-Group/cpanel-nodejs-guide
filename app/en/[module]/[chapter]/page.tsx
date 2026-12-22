import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideShell } from "@/components/guide/guide-shell";
import { getAllStaticParams, getChapterContext } from "@/lib/guide";

interface PageProps {
  params: Promise<{ module: string; chapter: string }>;
}

export function generateStaticParams() {
  return getAllStaticParams("en");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { module: moduleSlug, chapter: chapterSlug } = await params;
  const ctx = getChapterContext("en", moduleSlug, chapterSlug);
  if (!ctx) return {};
  return {
    title: ctx.chapter.title,
    description: ctx.chapter.summary,
  };
}

export default async function EnglishChapterPage({ params }: PageProps) {
  const { module: moduleSlug, chapter: chapterSlug } = await params;
  const ctx = getChapterContext("en", moduleSlug, chapterSlug);
  if (!ctx) notFound();

  return (
    <GuideShell
      doc={ctx.doc}
      currentModule={ctx.currentModule}
      chapter={ctx.chapter}
      prev={ctx.prev}
      next={ctx.next}
    />
  );
}
