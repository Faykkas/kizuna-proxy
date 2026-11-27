import "server-only";
import type { LedgerEntry } from "./mayuko";
import type { SupabaseClient } from "@supabase/supabase-js";
import { fetchAll, type EntityRow } from "./queries";
import type { Expense, Purchase, ReceiptLink, ShippingOrder } from "./accounting";

// Lectures pour la comptabilité (lecture seule : uniquement .select()).

export function loadPaidLinksForJournal(sb: SupabaseClient) {
  return fetchAll<ReceiptLink>((from, to) =>
    sb
      .from("payment_links")
      .select("id,label,client_name,paid_at,amount_jpy,item_amount_jpy,fee_amount_jpy,paypal_fee_jpy,paypal_real_fee_jpy,is_shipping,paypal_order_id")
      .eq("status", "paid")
      .order("paid_at")
      .range(from, to),
  );
}

export async function loadExpenses(sb: SupabaseClient): Promise<Expense[]> {
  const { data, error } = await sb.from("business_expenses").select("id,label,category,amount_jpy,frequency,notes").order("sort_order").order("created_at");
  if (error) throw new Error(error.message);
  return (data ?? []) as Expense[];
}

/** Entités fiscales, ou liste vide si la migration de la phase 0 n'est pas encore appliquée. */
export async function loadEntitiesSafe(sb: SupabaseClient): Promise<EntityRow[]> {
  const { data, error } = await sb.from("business_entities").select("id,name,notes,active_from,active_to").order("name");
  if (error) return [];
  return (data ?? []) as EntityRow[];
}

const LEDGER_TABLE_MISSING = new Set(["42P01", "PGRST205"]);

/** Registre « À rembourser à Mayuko » : mouvements saisis à la main. `available: false` tant que le SQL 20261101130000 n'est pas appliqué. */
export async function loadMayukoLedgerSafe(sb: SupabaseClient): Promise<{ available: boolean; rows: LedgerEntry[] }> {
  const { data, error } = await sb
    .from("mayuko_ledger")
    .select("id,entry_date,kind,amount_jpy,note")
    .order("entry_date", { ascending: false })
    .order("id", { ascending: false });
  if (error) {
    if (LEDGER_TABLE_MISSING.has(error.code ?? "") || /mayuko_ledger/.test(error.message)) return { available: false, rows: [] };
    throw new Error(error.message);
  }
  return { available: true, rows: (data ?? []) as LedgerEntry[] };
}

/** Achats ponctuels (cartons, stock…). `available: false` tant que le SQL 20261117120000 n'est pas appliqué. */
export async function loadPurchasesSafe(sb: SupabaseClient): Promise<{ available: boolean; rows: Purchase[] }> {
  const { data, error } = await sb
    .from("expense_purchases")
    .select("id,spent_on,label,category,amount_jpy,notes")
    .order("spent_on", { ascending: false })
    .order("id", { ascending: false });
  if (error) {
    if (LEDGER_TABLE_MISSING.has(error.code ?? "") || /expense_purchases/.test(error.message)) return { available: false, rows: [] };
    throw new Error(error.message);
  }
  return { available: true, rows: (data ?? []) as Purchase[] };
}

/** Commandes pour la marge sur les colis. `available: false` tant que le SQL 20261128120000 (coût réel d'envoi) n'est pas appliqué. */
export async function loadShippingOrdersSafe(sb: SupabaseClient): Promise<{ available: boolean; rows: ShippingOrder[] }> {
  try {
    const rows = await fetchAll<ShippingOrder>((from, to) =>
      sb
        .from("orders")
        .select("id,client_name,status,purchase_date,shipping_cost_jpy,shipping_paid,shipping_real_cost_jpy")
        .order("id")
        .range(from, to),
    );
    return { available: true, rows };
  } catch (e) {
    if (/shipping_real_cost_jpy/.test((e as Error).message)) return { available: false, rows: [] };
    throw e;
  }
}
