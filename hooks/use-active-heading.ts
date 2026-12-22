"use client";

import { useEffect, useState } from "react";

export function useActiveHeading(headingIds: string[]): string {
  const [activeId, setActiveId] = useState(headingIds[0] ?? "");

  useEffect(() => {
    if (headingIds.length === 0) return;
    setActiveId(headingIds[0]);

    const elements = headingIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-80px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headingIds]);

  return activeId;
}
