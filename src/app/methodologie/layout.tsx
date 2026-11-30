import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Méthodologie",
  description:
    "Découvrez le modèle statistique derrière le simulateur : Monte-Carlo, drift, vote utile et hypothèses de participation.",
  path: "/methodologie",
});

export default function MethodologieLayout({ children }: { children: React.ReactNode }) {
  return children;
}
