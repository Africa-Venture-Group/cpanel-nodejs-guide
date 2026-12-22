import type { Metadata } from "next";
import { GuideIndex } from "@/components/guide/guide-index";
import { getDocument } from "@/lib/guide";

export const metadata: Metadata = {
  title: "Deploy Next.js & Node.js on cPanel",
  description:
    "Official Africa Venture Group guide for preparing, optimizing, and deploying Next.js and Node.js apps on cPanel (CloudLinux / LiteSpeed).",
};

export default function EnglishHomePage() {
  return <GuideIndex doc={getDocument("en")} />;
}
