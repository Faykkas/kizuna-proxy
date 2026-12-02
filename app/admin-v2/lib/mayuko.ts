// Ce que Samuel doit à Mayuko : l'argent des achats des clients qu'elle avance.
//
// Règle (affichée telle quelle dans l'admin) :
//   dû = achats des clients depuis la reprise (prix des ARTICLES, jamais les frais de service)
//        + avances supplémentaires (livraison, taxes… payées par Mayuko)
//        − remboursements déjà faits.
// Un achat est compté quand la commande est « Attente de l'événement » ou au moins « Acheté » : pour un événement, Mayuko
// avance l'argent avant (réservation, billets, achats sur place). Les commandes « Demande reçue », « Achat en cours »,
// « Action requise » et « Annulé » ne sont pas encore des achats faits par Mayuko.
// Les lignes « commission package » ne sont pas des achats. La semaine va du lundi au dimanche.
//
// Fichier sans dépendance, testable seul.

export const FALLBACK_START = "2026-11-01";

export type PurchaseOrder = {
  id: number;
  client_name: string | null;
  status: string | null;
  purchase_date: string | null;
  item_price_jpy: number | null;
};

export type LedgerEntry = {
  id: number;
  entry_date: string;
  kind: "repayment" | "advance";
  amount_jpy: number;
  note: string | null;
};

/** Statuts qui veulent dire « l'argent a été avancé par Mayuko » (article acheté, ou commande en attente de l'événement). */
const BOUGHT = new Set([
  "Awaiting Event",
  "Purchased",
  "Seller Shipped",
  "Received in Japan",
  "Photos Uploaded",
  "Packing",
  "Awaiting Shipping Payment",
  "Shipped",
  "Delivered",
  "Purchased — Awaiting Delivery",
  "Purchased — Awaiting Event",
]);

/** Statuts « pas encore acheté » : montrés à part, jamais comptés dans le dû. */
const NOT_YET = new Set(["Purchasing", "Action Required"]);

const COMMISSION_PACKAGE = /^\s*comm?iss?ion\s+pack(?:age|ing)\b/i;

export const isBought = (status: string | null | undefined): boolean => !!status && BOUGHT.has(status);
export const isNotYetBought = (status: string | null | undefined): boolean => !!status && NOT_YET.has(status);

const yen = (n: number | null | undefined): number => Math.max(0, Math.round(n ?? 0));
const isDay = (s: string | null | undefined): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s);

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Lundi de la semaine qui contient ce jour (AAAA-MM-JJ). */
export function weekStart(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  const sinceMonday = (d.getUTCDay() + 6) % 7;
  return addDays(day, -sinceMonday);
}

function counts(o: PurchaseOrder, since: string): boolean {
  return isDay(o.purchase_date) && o.purchase_date >= since && yen(o.item_price_jpy) > 0 && !COMMISSION_PACKAGE.test(o.client_name ?? "");
}

/** Achats à rembourser : articles des commandes déjà achetées, à partir de `since`. */
export function repayableOrders(orders: PurchaseOrder[], since: string): PurchaseOrder[] {
  return orders.filter((o) => counts(o, since) && isBought(o.status));
}

/** Commandes encore en cours d'achat depuis `since` : informatif, pas compté dans le dû. */
export function notYetBoughtTotal(orders: PurchaseOrder[], since: string): { total: number; count: number } {
  const rows = orders.filter((o) => counts(o, since) && isNotYetBought(o.status));
  return { total: rows.reduce((s, o) => s + yen(o.item_price_jpy), 0), count: rows.length };
}

export type Week = { start: string; end: string; total: number; orders: PurchaseOrder[] };

/** Achats regroupés par semaine (lundi → dimanche), la plus récente d'abord. */
export function groupByWeek(orders: PurchaseOrder[]): Week[] {
  const map = new Map<string, PurchaseOrder[]>();
  for (const o of orders) {
    if (!isDay(o.purchase_date)) continue;
    const k = weekStart(o.purchase_date);
    map.set(k, [...(map.get(k) ?? []), o]);
  }
  return [...map.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([start, list]) => ({
      start,
      end: addDays(start, 6),
      total: list.reduce((s, o) => s + yen(o.item_price_jpy), 0),
      orders: [...list].sort((a, b) => (b.purchase_date ?? "").localeCompare(a.purchase_date ?? "") || b.id - a.id),
    }));
}

export type Balance = { purchases: number; advances: number; repayments: number; due: number };

/** Ce qui est dû : achats + avances − remboursements (peut être négatif si on a trop remboursé). */
export function balance(purchases: number, ledger: LedgerEntry[]): Balance {
  const advances = ledger.filter((e) => e.kind === "advance").reduce((s, e) => s + yen(e.amount_jpy), 0);
  const repayments = ledger.filter((e) => e.kind === "repayment").reduce((s, e) => s + yen(e.amount_jpy), 0);
  return { purchases, advances, repayments, due: purchases + advances - repayments };
}

// ── Catégorie d'une avance en plus (livraison, taxes Zonos, autre) ──
// Rangée en tête de la note (« Livraison — … »), pour ne pas avoir à changer la table.

export type AdvanceCategory = "shipping" | "zonos" | "other";
export const ADVANCE_CATEGORIES: AdvanceCategory[] = ["shipping", "zonos", "other"];
export const ADVANCE_LABEL: Record<AdvanceCategory, string> = { shipping: "Livraison", zonos: "Taxes Zonos", other: "Autre" };

const CAT_PREFIX = /^\s*(livraisons?|taxes?\s+zonos|zonos|autre)\s*(?:[—–:-]\s*|$)/i;

/** Catégorie lue dans la note, ou null si l'avance n'a pas encore été classée. */
export function advanceCategory(note: string | null | undefined): AdvanceCategory | null {
  const m = (note ?? "").match(CAT_PREFIX);
  if (!m) return null;
  const w = m[1].toLowerCase();
  if (w.startsWith("livraison")) return "shipping";
  if (w.includes("zonos")) return "zonos";
  return "other";
}

/** Le texte libre de la note, sans la catégorie. */
export function advanceNoteText(note: string | null | undefined): string {
  return (note ?? "").replace(CAT_PREFIX, "").trim();
}

/** Note complète : catégorie + texte libre (« Taxes Zonos — colis de Paola »). */
export function noteWithCategory(cat: AdvanceCategory, note: string | null | undefined): string {
  const text = advanceNoteText(note);
  return text ? `${ADVANCE_LABEL[cat]} — ${text}` : ADVANCE_LABEL[cat];
}

/** Total des avances par catégorie (les avances non classées vont dans « unsorted »). */
export function advancesByCategory(ledger: LedgerEntry[]): Record<AdvanceCategory | "unsorted", number> {
  const out = { shipping: 0, zonos: 0, other: 0, unsorted: 0 };
  for (const e of ledger) {
    if (e.kind !== "advance") continue;
    out[advanceCategory(e.note) ?? "unsorted"] += yen(e.amount_jpy);
  }
  return out;
}

// ── Relevé par mois ──────────────────────────────────────────────────────
// Pour chaque mois : achats (date d'achat) + avances (date de l'avance) = dû pour ce mois.
// Les remboursements sont imputés aux mois les plus anciens d'abord : « reste à rendre » dit ce qui n'est pas encore
// réglé pour chaque mois. Un trop-remboursé apparaît comme « crédit ».

export type MonthStatement = {
  month: string; // AAAA-MM
  purchases: number;
  advances: number;
  owed: number;
  repaidDuringMonth: number; // virements faits pendant ce mois (information)
  settled: number; // part du dû de ce mois déjà réglée (remboursements imputés)
  remaining: number;
};

export function monthlyStatement(purchases: PurchaseOrder[], ledger: LedgerEntry[]): { months: MonthStatement[]; credit: number } {
  const map = new Map<string, MonthStatement>();
  const get = (m: string) => {
    if (!map.has(m)) map.set(m, { month: m, purchases: 0, advances: 0, owed: 0, repaidDuringMonth: 0, settled: 0, remaining: 0 });
    return map.get(m)!;
  };
  for (const o of purchases) if (isDay(o.purchase_date)) get(o.purchase_date.slice(0, 7)).purchases += yen(o.item_price_jpy);
  for (const e of ledger) {
    if (!isDay(e.entry_date)) continue;
    const s = get(e.entry_date.slice(0, 7));
    if (e.kind === "advance") s.advances += yen(e.amount_jpy);
    else s.repaidDuringMonth += yen(e.amount_jpy);
  }
  let pool = ledger.filter((e) => e.kind === "repayment").reduce((s, e) => s + yen(e.amount_jpy), 0);
  const months = [...map.values()].sort((a, b) => a.month.localeCompare(b.month));
  for (const m of months) {
    m.owed = m.purchases + m.advances;
    m.settled = Math.min(m.owed, pool);
    pool -= m.settled;
    m.remaining = m.owed - m.settled;
  }
  return { months, credit: pool };
}
