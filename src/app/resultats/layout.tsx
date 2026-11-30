import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Résultats",
  description:
    "Visualisez les résultats de votre simulation : trajectoires de sondages, scores au premier tour et probabilités de qualification.",
  path: "/resultats",
  // Page vide tant qu'aucune simulation n'a été lancée : rien à indexer.
  noindex: true,
});

export default function ResultatsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
