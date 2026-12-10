import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import ReviewClient from "./ReviewClient";
import { yearReview, type ReviewOrder, type YearReview } from "../lib/yearReview";

// Rétrospective 2026 : chiffres calculés côté serveur depuis les vraies commandes (clé serveur), rafraîchis toutes les heures.
// Seuls des totaux sont envoyés à la page : jamais de nom, d'email ni de montant.

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Kizuna Proxy 2026 in Review: Orders, Countries & Highlights",
  description: "Our first year as a Tokyo personal shopper: orders, customers, parcels shipped worldwide, what you asked for most and where your parcels went.",
  alternates: { canonical: "https://kizunaproxy.com/year-in-review-2026" },
  openGraph: { images: ["https://kizunaproxy.com/og-image.png"], title: "Kizuna Proxy: our 2026", url: "https://kizunaproxy.com/year-in-review-2026" },
};

async function loadReview(): Promise<YearReview | null> {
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
  return yearReview(rows, "2026");
}

export default async function YearInReviewPage() {
  const review = await loadReview();
  return <ReviewClient review={review} />;
}
