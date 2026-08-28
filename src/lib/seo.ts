const SITE_NAME = "Basmala Farm";
const DEFAULT_DESCRIPTION =
  "Basmala Farm - dekorativ va mini quyonlar, quyon fermasi, qafaslar va xariddan keyingi parvarish bo'yicha ishonchli manzil.";

type SeoOptions = {
  title: string;
  description?: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
};

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export function getSiteUrl(): string | null {
  const value =
    import.meta.env["VITE_SITE_URL"] ||
    process.env["SITE_URL"] ||
    process.env["URL"] ||
    process.env["CF_PAGES_URL"];

  if (!value || typeof value !== "string") return null;
  return trimTrailingSlash(value);
}

export function absoluteUrl(path: string): string | null {
  if (/^https?:\/\//i.test(path)) return path;
  const siteUrl = getSiteUrl();
  if (!siteUrl) return null;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image,
  noindex,
  jsonLd,
}: SeoOptions) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : null;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Basmala Farm, quyon sotiladi, dekorativ quyon, mini quyon, top 10 quyon, 10 ta eng yaxshi quyon, rabbit, bunny, rabbit farm Uzbekistan",
      },
      { name: "robots", content: noindex ? "noindex,nofollow" : "index,follow" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(jsonLd ? [{ "script:ld+json": jsonLd }] : []),
    ],
    links: [...(url ? [{ rel: "canonical", href: url }] : [])],
  };
}

export function siteJsonLd() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_NAME,
        ...(url ? { url, logo: `${url}/favicon.png` } : {}),
        sameAs: ["https://t.me/basmalafarm", "https://www.instagram.com/basmala_farm"],
      },
      {
        "@type": "LocalBusiness",
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Toshkent",
          addressRegion: "Toshkent",
          addressCountry: "UZ",
        },
        telephone: "+998 94 828 98 82",
        ...(url ? { url } : {}),
      },
      {
        "@type": "WebSite",
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "uz",
        ...(url ? { url } : {}),
        potentialAction: url
          ? {
              "@type": "SearchAction",
              target: `${url}/rabbits?search={search_term_string}`,
              "query-input": "required name=search_term_string",
            }
          : undefined,
      },
    ],
  };
}
