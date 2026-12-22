"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { GuideDocument } from "@/lib/guide/types";
import { buildSearchIndex, searchGuide } from "@/lib/guide/search";

export function useGuideSearch(doc: GuideDocument) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const index = useMemo(() => buildSearchIndex(doc), [doc]);
  const results = useMemo(() => searchGuide(index, query), [index, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (event.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const clear = () => {
    setQuery("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return {
    query,
    setQuery: (next: string) => {
      setQuery(next);
      setIsOpen(next.trim().length > 0);
    },
    isOpen,
    setIsOpen,
    results,
    inputRef,
    containerRef,
    clear,
  };
}
