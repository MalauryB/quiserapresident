import type { MetadataRoute } from "next";
import { SITE_URL, LAST_DATA_UPDATE } from "@/lib/seo";

// /resultats n'y figure pas : la page est vide tant qu'aucune simulation n'a été lancée.
// Dates : LAST_DATA_UPDATE pour les pages qui affichent les données des sondages,
// date de dernière modification réelle pour les pages de contenu fixe.
export default function sitemap(): MetadataRoute.Sitemap {
  const data = new Date(LAST_DATA_UPDATE);
  return [
    { url: SITE_URL, lastModified: data, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/simulation`, lastModified: data, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/methodologie`, lastModified: new Date("2026-11-28"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/a-propos`, lastModified: new Date("2026-11-28"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: new Date("2026-11-28"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
