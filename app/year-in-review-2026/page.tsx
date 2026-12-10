import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import ReviewClient from "./ReviewClient";
import { yearReview, type ReviewOrder } from "../lib/yearReview";

export type PublicReview = { busiestMonth: string | null; categories: string[]; topCountries: string[] };

// Rétrospective 2026 : chiffres calculés côté serveur depuis les vraies commandes (clé serveur), rafraîchis toutes les heures.
// Aucun chiffre n'est envoyé à la page (ni affiché) : seulement le mois record, l'ordre des catégories et les pays.

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Kizuna Proxy 2026 in Review: Our Year in Japan",
  description: "Our first year as a Tokyo personal shopper: the highlights of 2026, what you asked us for most and where your parcels went.",
  alternates: { canonical: "https://kizunaproxy.com/year-in-review-2026" },
  openGraph: { images: ["https://kizunaproxy.com/og-image.png"], title: "Kizuna Proxy: our 2026", url: "https://kizunaproxy.com/year-in-review-2026" },
};

async function loadReview(): Promise<PublicReview | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const rows: ReviewOrder[] = [];
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await sb
      .from("orders")
      .select("status, delivery_country, client_name, client_email, purchase_date, items")
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) return null;
    rows.push(...((data as ReviewOrder[]) || []));
    if (!data || data.length < 1000) break;
  }
  const r = yearReview(rows, "2026");
  return { busiestMonth: r.busiestMonth?.month ?? null, categories: r.categories, topCountries: r.topCountries };
}

export default async function YearInReviewPage() {
  const review = await loadReview();
  return <ReviewClient review={review} />;
}
