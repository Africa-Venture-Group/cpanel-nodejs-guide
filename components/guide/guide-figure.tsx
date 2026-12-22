"use client";

import { Camera, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { FigureAnnotation, Locale } from "@/lib/guide/types";
import { UI_LABELS } from "@/lib/guide/ui-labels";
import { cn, withBasePath } from "@/lib/utils";

interface GuideFigureProps {
  captureId: string;
  src?: string;
  alt: string;
  caption: string;
  screenTitle: string;
  captureInstructions: string;
  annotations: FigureAnnotation[];
  locale: Locale;
}

function getBadgeToneClass(tone: FigureAnnotation["tone"]): string {
  switch (tone) {
    case "secondary":
      return "bg-secondary text-secondary-foreground";
    case "accent":
      return "bg-accent text-accent-foreground";
    case "warning":
      return "bg-warning text-primary-foreground";
    default:
      return "bg-primary text-primary-foreground";
  }
}

export function GuideFigure({
  captureId,
  src,
  alt,
  caption,
  screenTitle,
  captureInstructions,
  annotations,
  locale,
}: GuideFigureProps) {
  const [open, setOpen] = useState(false);
  const labels = UI_LABELS[locale];
  const resolvedSrc = src ? withBasePath(src) : undefined;

  return (
    <figure className="space-y-3">
      {resolvedSrc ? (
        <div className="overflow-hidden rounded-lg border border-border bg-background">
          <img
            src={resolvedSrc}
            alt={alt}
            className="block h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border bg-surface p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                <Camera className="size-4" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-medium uppercase tracking-[1.5px] text-primary">
                  {labels.pendingCaptureTitle} · {captureId}
                </p>
                <p className="text-sm font-medium text-foreground">{screenTitle}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {captureInstructions}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{labels.pendingCaptureHint}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="text-xs text-muted-foreground">{caption}</figcaption>
        {resolvedSrc && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            data-guide-no-print
            className="h-7 gap-1.5 px-2.5 text-xs text-primary"
          >
            <Maximize2 className="size-3.5" />
            <span>{labels.enlarge}</span>
          </Button>
        )}
      </div>

      {annotations.length > 0 && (
        <ol className="space-y-2.5 border-t border-border pt-3">
          {annotations.map((ann) => (
            <li key={ann.index} className="flex items-start gap-3">
              <span
                className={cn(
                  "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium",
                  getBadgeToneClass(ann.tone)
                )}
              >
                {ann.index}
              </span>
              <div className="text-sm leading-snug">
                <p className="font-medium text-foreground">{ann.label}</p>
                <p className="text-muted-foreground">{ann.description}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {resolvedSrc && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-5xl bg-background p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle className="text-base font-medium text-primary">
                {screenTitle}
              </DialogTitle>
            </DialogHeader>
            <div className="overflow-hidden rounded-md border border-border bg-surface">
              <img src={resolvedSrc} alt={alt} className="block h-auto w-full" />
            </div>
            {annotations.length > 0 && (
              <ol className="grid gap-3 pt-2 sm:grid-cols-2">
                {annotations.map((ann) => (
                  <li key={ann.index} className="flex items-start gap-2.5 text-xs">
                    <span
                      className={cn(
                        "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium",
                        getBadgeToneClass(ann.tone)
                      )}
                    >
                      {ann.index}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{ann.label}</p>
                      <p className="text-muted-foreground">{ann.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </DialogContent>
        </Dialog>
      )}
    </figure>
  );
}
