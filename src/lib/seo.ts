import type { Metadata } from "next";

export const SITE_URL = "https://www.quiserapresident.fr";
export const APP_NAME = "Qui pour l’Élysée ?";

/** Date de la dernière mise à jour des données (sondages, points de départ).
 *  À modifier à chaque nouvelle migration de scores. Sert au sitemap et à la page d'accueil. */
export const LAST_DATA_UPDATE = "2026-11-28";
export const LAST_DATA_UPDATE_LABEL = "fin novembre 2026";

/**
 * Métadonnées d'une page : titre, description, URL canonique, Open Graph et Twitter.
 * Next.js ne fusionne pas les objets imbriqués (openGraph, alternates) entre layouts :
 * chaque page doit donc les redéfinir entièrement, sinon elle hérite de l'URL de l'accueil.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: path,
      siteName: APP_NAME,
      title: `${title} | ${APP_NAME}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${APP_NAME}`,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
