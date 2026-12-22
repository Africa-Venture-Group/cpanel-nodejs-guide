import { GuideIndex } from "@/components/guide/guide-index";
import { getDocument } from "@/lib/guide";

export default function HomePage() {
  return <GuideIndex doc={getDocument("fr")} />;
}
