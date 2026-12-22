"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import type { Locale } from "@/lib/guide/types";

interface GuideCodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  caption?: string;
  locale: Locale;
}

export function GuideCodeBlock({
  code,
  filename,
  language,
  caption,
  locale,
}: GuideCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const labels = UI_LABELS[locale];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border bg-muted/70 px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {filename ? (
            <span className="font-mono font-medium text-foreground">{filename}</span>
          ) : (
            <span className="font-mono uppercase tracking-wide">{language || "text"}</span>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          data-guide-no-print
          className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-primary"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-accent" />
              <span className="text-accent">{labels.copied}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>{labels.copy}</span>
            </>
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
      {caption && (
        <p className="border-t border-border bg-background px-3.5 py-2 text-xs text-muted-foreground">
          {caption}
        </p>
      )}
    </div>
  );
}
