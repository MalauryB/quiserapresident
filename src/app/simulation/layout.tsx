import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Simulation",
  description:
    "Paramétrez les candidats, ajustez les dynamiques et lancez votre simulation de l'élection présidentielle 2027.",
  path: "/simulation",
});

export default function SimulationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
