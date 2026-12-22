export type Locale = "fr" | "en";

export type ModuleIconName =
  | "server"
  | "zap"
  | "upload"
  | "git-branch"
  | "wrench"
  | "activity";

export type CalloutVariant = "note" | "tip" | "important";

export type InlineSegment =
  | { type: "text"; text: string }
  | { type: "bold"; text: string }
  | { type: "code"; text: string }
  | { type: "uiPath"; parts: string[] }
  | { type: "uiButton"; label: string }
  | { type: "uiField"; label: string }
  | { type: "link"; label: string; href: string };

export interface FigureAnnotation {
  index: number;
  label: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "warning";
}

export type ContentBlock =
  | { type: "paragraph"; segments: InlineSegment[] }
  | { type: "steps"; items: InlineSegment[][] }
  | { type: "bullets"; items: InlineSegment[][] }
  | {
      type: "code";
      filename?: string;
      language?: string;
      code: string;
      caption?: string;
    }
  | {
      type: "callout";
      variant: CalloutVariant;
      title: string;
      segments: InlineSegment[];
    }
  | {
      type: "table";
      caption?: string;
      headers: string[];
      rows: InlineSegment[][][];
    }
  | {
      type: "tree";
      title: string;
      lines: { path: string; note: string; highlight?: "required" | "generated" | "secret" }[];
    }
  | {
      type: "figure";
      captureId: string;
      src?: string;
      alt: string;
      caption: string;
      screenTitle: string;
      captureInstructions: string;
      annotations: FigureAnnotation[];
    };

export interface GuideSection {
  id: string;
  heading: string;
  blocks: ContentBlock[];
}

export interface GuideChapter {
  slug: string;
  title: string;
  summary: string;
  status: "ready" | "draft";
  intro: InlineSegment[][];
  sections: GuideSection[];
  related?: { moduleSlug: string; chapterSlug: string }[];
}

export interface GuideModule {
  slug: string;
  title: string;
  description: string;
  icon: ModuleIconName;
  status: "ready" | "coming-soon";
  chapters: GuideChapter[];
}

export interface GuideDocument {
  locale: Locale;
  kicker: string;
  title: string;
  description: string;
  modules: GuideModule[];
}

export interface SearchResult {
  id: string;
  moduleSlug: string;
  moduleTitle: string;
  chapterSlug: string;
  chapterTitle: string;
  sectionId?: string;
  sectionHeading?: string;
  snippet: string;
}
