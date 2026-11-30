import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "À propos",
  description:
    "Qui sommes-nous ? Découvrez l'équipe et la mission derrière le simulateur présidentielle 2027.",
  path: "/a-propos",
});

export default function AProposLayout({ children }: { children: React.ReactNode }) {
  return children;
}
