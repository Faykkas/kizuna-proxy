import type { MetadataRoute } from "next";
import { SUPPORTED_LANGS } from "./translations";

const BASE = "https://kizunaproxy.com";

const BLOG_SLUGS = [
  "how-to-buy-from-mercari-japan",
  "yahoo-auctions-japan-guide",
  "best-pokemon-cards-japan-2026",
  "pokemon-center-tokyo-exclusives",
  "supreme-japan-drops-guide",
  "nike-japan-exclusives-guide",
  "anime-figures-japan-guide",
  "japanese-trading-cards-guide-2026",
  "japan-shipping-guide-2026",
  "comiket-japan-guide",
  "comitia-japan-guide",
  "ichiban-kuji-japan-guide",
  "tokyo-anime-events-guide",
  "kpop-photocards-japan-guide",
  "japan-package-forwarding-guide",
  "tokyo-discreet-pickup-service",
  "buy-coach-bags-japan",
  "buy-sanrio-japan",
  "buy-onitsuka-tiger-japan",
  "buy-porter-yoshida-bags-japan",
  "resident-evil-30th-anniversary-exhibition-tokyo",
  "agf-ikebukuro-animate-girls-festival-2026",
  "order-christmas-gifts-from-japan-2026",
  "starbucks-japan-christmas-2026-collection",
  "buy-starbucks-japan-tumblers-guide",
  "fukubukuro-japan-lucky-bags-2027-guide",
];

const LANDING_SLUGS = [
  "tokyo-in-store-personal-shopper",
  "japan-pop-up-store-proxy",
  "pokemon-one-piece-card-proxy-japan",
  "business-sourcing",
];

const NON_EN_LOCALES = SUPPORTED_LANGS.filter((l) => l !== "en");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const main = [
    { url: BASE, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${BASE}/services`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/pricing`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/shipping`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/how-it-works`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/request`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/why-kizuna`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/good-to-know`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/what-we-buy`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/christmas`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${BASE}/coupons`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/reservation-assistance`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/reviews`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${BASE}/faq`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/events`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${BASE}/ig`, priority: 0.6, changeFrequency: "weekly" as const },
    { url: `${BASE}/holidays`, priority: 0.6, changeFrequency: "weekly" as const },
    { url: `${BASE}/year-in-review-2026`, priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${BASE}/news`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${BASE}/blog`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${BASE}/tokyo-in-store-personal-shopper`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/japan-pop-up-store-proxy`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/pokemon-one-piece-card-proxy-japan`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/business-sourcing`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/shop`, priority: 0.7, changeFrequency: "daily" as const },
    { url: `${BASE}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const blog = BLOG_SLUGS.map(slug => ({
    url: `${BASE}/blog/${slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const blogLocales = NON_EN_LOCALES.flatMap(locale =>
    BLOG_SLUGS.map(slug => ({
      url: `${BASE}/blog/${locale}/${slug}`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    }))
  );

  const landingLocales = NON_EN_LOCALES.flatMap(locale =>
    LANDING_SLUGS.map(slug => ({
      url: `${BASE}/${locale}/${slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    }))
  );

  return [...main, ...blog, ...blogLocales, ...landingLocales].map(entry => ({ ...entry, lastModified: now }));
}
