import type { ContentBlock, GuideDocument, InlineSegment, SearchResult } from "./types";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function segmentsToPlainText(segments: InlineSegment[]): string {
  return segments
    .map((seg) => {
      switch (seg.type) {
        case "text":
        case "bold":
        case "code":
          return seg.text;
        case "uiPath":
          return seg.parts.join(" ");
        case "uiButton":
        case "uiField":
        case "link":
          return seg.label;
      }
    })
    .join(" ");
}

function blockToPlainText(block: ContentBlock): string {
  switch (block.type) {
    case "paragraph":
    case "callout":
      return segmentsToPlainText(block.segments);
    case "steps":
    case "bullets":
      return block.items.map(segmentsToPlainText).join(" ");
    case "code":
      return `${block.filename ?? ""} ${block.caption ?? ""} ${block.code}`;
    case "table":
      return [
        block.caption ?? "",
        block.headers.join(" "),
        ...block.rows.map((r) => r.map(segmentsToPlainText).join(" ")),
      ].join(" ");
    case "tree":
      return `${block.title} ${block.lines.map((l) => `${l.path} ${l.note}`).join(" ")}`;
    case "figure":
      return `${block.captureId} ${block.caption} ${block.annotations.map((a) => `${a.label} ${a.description}`).join(" ")}`;
  }
}

export function buildSearchIndex(doc: GuideDocument): SearchResult[] {
  const entries: SearchResult[] = [];

  for (const mod of doc.modules) {
    for (const chapter of mod.chapters) {
      const introText = chapter.intro.map(segmentsToPlainText).join(" ");
      entries.push({
        id: `${mod.slug}/${chapter.slug}`,
        moduleSlug: mod.slug,
        moduleTitle: mod.title,
        chapterSlug: chapter.slug,
        chapterTitle: chapter.title,
        snippet: introText || chapter.summary,
      });

      for (const section of chapter.sections) {
        const body = section.blocks.map(blockToPlainText).join(" ");
        entries.push({
          id: `${mod.slug}/${chapter.slug}#${section.id}`,
          moduleSlug: mod.slug,
          moduleTitle: mod.title,
          chapterSlug: chapter.slug,
          chapterTitle: chapter.title,
          sectionId: section.id,
          sectionHeading: section.heading,
          snippet: body.slice(0, 180),
        });
      }
    }
  }

  return entries;
}

export function searchGuide(index: SearchResult[], rawQuery: string): SearchResult[] {
  const query = normalize(rawQuery);
  if (query.length < 2) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const scored: { score: number; entry: SearchResult }[] = [];

  for (const entry of index) {
    const titleNorm = normalize(entry.chapterTitle);
    const headingNorm = normalize(entry.sectionHeading ?? "");
    const moduleNorm = normalize(entry.moduleTitle);
    const snippetNorm = normalize(entry.snippet);
    const full = `${moduleNorm} ${titleNorm} ${headingNorm} ${snippetNorm}`;

    if (!tokens.every((t) => full.includes(t))) continue;

    let score = 0;
    for (const t of tokens) {
      if (headingNorm.includes(t)) score += 6;
      if (titleNorm.includes(t)) score += 5;
      if (moduleNorm.includes(t)) score += 2;
      if (snippetNorm.includes(t)) score += 1;
    }

    scored.push({ score, entry });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((item) => item.entry);
}
