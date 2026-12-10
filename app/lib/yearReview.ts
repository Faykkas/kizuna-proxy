// Chiffres de la rétrospective annuelle (/year-in-review-2026). Seulement des totaux : jamais de nom, d'email ni d'argent.
// Fonction pure, testée (yearReview.test.ts). Mêmes règles que les chiffres de l'accueil (lib/siteStats.ts) :
// les lignes internes « commission package », les commandes annulées et les demandes non confirmées (Pending) ne comptent pas.

import { normalizeCountry } from "./siteStats.ts";

export type ReviewOrder = {
  status: string | null;
  delivery_country: string | null;
  client_name: string | null;
  client_email: string | null;
  purchase_date: string | null;
  items: string | null;
};

export type CategoryKey = "marketplaces" | "events" | "fashion" | "cards" | "sneakers" | "anime";

// Mots-clés cherchés dans la description des commandes (une commande peut compter dans plusieurs catégories).
const CATEGORY_WORDS: Record<CategoryKey, RegExp> = {
  marketplaces: /mercari|yahoo|rakuten|fleamarket|flea market|paypay|jimoty/i,
  events: /event|reservation|réservation|agf|pop ?up|jump|comiket|comitia|ticket|exhibition/i,
  fashion: /coach|madhappy|beams|supreme|musinsa|brandy|iron heart|uniqlo|grl|swatch|bag/i,
  cards: /pok[eé]mon|card|tcg|vanguard|yu-?gi-?oh|bushiroad/i,
  sneakers: /nike|onitsuka|asics|sneaker|shoes/i,
  anime: /animate|bandai|square enix|melonbook|figure|manga|jojo|sanrio|nintendo|usj|one piece|chiikawa|gundam/i,
};

const COMMISSION_PACKAGE = /^\s*comm?iss?ion\s+pack(?:age|ing)\b/i;

export function yearReview(orders: ReviewOrder[], year: string) {
  const real = orders.filter(
    (o) => (o.purchase_date ?? "").startsWith(year) && o.status !== "Cancelled" && o.status !== "Pending" && !COMMISSION_PACKAGE.test(o.client_name ?? ""),
  );

  const who = (o: ReviewOrder) => (o.client_email || o.client_name || "").trim().toLowerCase();
  const perCustomer = new Map<string, number>();
  for (const o of real) {
    const k = who(o);
    if (k) perCustomer.set(k, (perCustomer.get(k) ?? 0) + 1);
  }

  const countries = new Map<string, number>();
  for (const o of real) {
    const c = normalizeCountry(o.delivery_country);
    if (c && c !== "JP" && /^[A-Z]{2}$/.test(c)) countries.set(c, (countries.get(c) ?? 0) + 1);
  }

  const months = new Map<string, number>();
  for (const o of real) {
    const m = (o.purchase_date as string).slice(0, 7);
    months.set(m, (months.get(m) ?? 0) + 1);
  }
  const monthList = [...months.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([month, count]) => ({ month, count }));
  const busiest = monthList.reduce<{ month: string; count: number } | null>((b, m) => (!b || m.count > b.count ? m : b), null);

  const categories = Object.fromEntries(Object.keys(CATEGORY_WORDS).map((k) => [k, 0])) as Record<CategoryKey, number>;
  for (const o of real) {
    const text = o.items ?? "";
    for (const [k, re] of Object.entries(CATEGORY_WORDS) as [CategoryKey, RegExp][]) if (re.test(text)) categories[k] += 1;
  }

  return {
    orders: real.length,
    customers: perCustomer.size,
    returningCustomers: [...perCustomer.values()].filter((n) => n > 1).length,
    shipped: real.filter((o) => o.status === "Shipped" || o.status === "Delivered").length,
    countries: countries.size,
    topCountries: [...countries.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10).map(([code]) => code),
    firstOrder: real.map((o) => o.purchase_date as string).sort()[0] ?? null,
    months: monthList,
    busiestMonth: busiest,
    categories: (Object.entries(categories) as [CategoryKey, number][]).sort((a, b) => b[1] - a[1]).filter(([, n]) => n > 0).map(([key]) => key),
  };
}

export type YearReview = ReturnType<typeof yearReview>;
