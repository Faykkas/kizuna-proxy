import test from "node:test";
import assert from "node:assert/strict";
import { addDays, advanceCategory, advanceNoteText, advancesByCategory, balance, groupByWeek, monthlyStatement, noteWithCategory, notYetBoughtTotal, repayableOrders, weekStart, type LedgerEntry, type PurchaseOrder } from "./mayuko.ts";

const o = (id: number, date: string, price: number, status = "Purchased", name = "Client"): PurchaseOrder => ({
  id,
  client_name: name,
  status,
  purchase_date: date,
  item_price_jpy: price,
});

test("la semaine commence le lundi", () => {
  assert.equal(weekStart("2026-11-01"), "2026-10-26"); // dimanche → lundi précédent
  assert.equal(weekStart("2026-11-02"), "2026-11-02"); // lundi
  assert.equal(weekStart("2026-11-08"), "2026-11-02"); // dimanche
  assert.equal(addDays("2026-11-30", 1), "2026-12-01");
});

test("on ne compte que les achats faits depuis la reprise, sur des commandes déjà achetées", () => {
  const orders = [
    o(1, "2026-10-30", 5000), // avant la reprise
    o(2, "2026-11-01", 8000), // le jour de la reprise
    o(3, "2026-11-03", 3000, "Delivered"),
    o(4, "2026-11-04", 9000, "Pending"), // demande reçue
    o(5, "2026-11-04", 4000, "Cancelled"),
    o(6, "2026-11-05", 7000, "Purchasing"), // pas encore acheté
    o(7, "2026-11-06", 2000, "Shipped"),
    o(8, "2026-11-07", 6000, "Awaiting Event"), // en attente de l'événement : Mayuko a avancé l'argent
    o(9, "2026-11-08", 1000, "Action Required"), // pas encore acheté
  ];
  const rows = repayableOrders(orders, "2026-11-01");
  assert.deepEqual(rows.map((r) => r.id), [2, 3, 7, 8]);
  assert.equal(rows.reduce((s, r) => s + (r.item_price_jpy ?? 0), 0), 19000);
  assert.deepEqual(notYetBoughtTotal(orders, "2026-11-01"), { total: 8000, count: 2 });
});

test("les commissions colis et les commandes sans prix d'article ne sont pas des achats", () => {
  const orders = [o(1, "2026-11-02", 5000, "Shipped", "COMISSION PACKING 12/1"), o(2, "2026-11-02", 0), o(3, "2026-11-02", 1500)];
  assert.deepEqual(repayableOrders(orders, "2026-11-01").map((r) => r.id), [3]);
});

test("regroupement par semaine, la plus récente d'abord", () => {
  const weeks = groupByWeek([o(1, "2026-11-01", 100), o(2, "2026-11-03", 200), o(3, "2026-11-09", 300), o(4, "2026-11-08", 400)]);
  assert.deepEqual(weeks.map((w) => [w.start, w.end, w.total]), [
    ["2026-11-09", "2026-11-15", 300],
    ["2026-11-02", "2026-11-08", 600],
    ["2026-10-26", "2026-11-01", 100],
  ]);
});

test("solde : achats + avances − remboursements", () => {
  const ledger = [
    { id: 1, entry_date: "2026-11-09", kind: "repayment" as const, amount_jpy: 10000, note: null },
    { id: 2, entry_date: "2026-11-09", kind: "advance" as const, amount_jpy: 2500, note: "EMS" },
  ];
  assert.deepEqual(balance(13000, ledger), { purchases: 13000, advances: 2500, repayments: 10000, due: 5500 });
  assert.equal(balance(0, []).due, 0);
});

test("avances : la catégorie (livraison, Zonos, autre) est lue et écrite dans la note", () => {
  assert.equal(advanceCategory("Livraisons"), "shipping");
  assert.equal(advanceCategory("Livraison — colis de Paola"), "shipping");
  assert.equal(advanceCategory("Taxes Zonos"), "zonos");
  assert.equal(advanceCategory("zonos: Marlon"), "zonos");
  assert.equal(advanceCategory("Autre — timbres"), "other");
  assert.equal(advanceCategory("virement du 10"), null);
  assert.equal(advanceCategory(null), null);
  assert.equal(noteWithCategory("zonos", "Livraison — colis de Paola"), "Taxes Zonos — colis de Paola");
  assert.equal(noteWithCategory("shipping", null), "Livraison");
  assert.equal(noteWithCategory("other", "Livraisons"), "Autre");
  assert.equal(advanceNoteText("Taxes Zonos — Marlon"), "Marlon");
  const e = (id: number, kind: "advance" | "repayment", amount_jpy: number, note: string | null) => ({ id, entry_date: "2026-11-10", kind, amount_jpy, note });
  assert.deepEqual(advancesByCategory([e(1, "advance", 35710, "Livraisons"), e(2, "advance", 4964, "Taxes Zonos"), e(3, "advance", 100, null), e(4, "repayment", 500000, "Livraison")]), { shipping: 35710, zonos: 4964, other: 0, unsorted: 100 });
});

test("relevé par mois : remboursements imputés aux mois les plus anciens d'abord", () => {
  const orders = [o(1, "2026-11-03", 1_000_000, "Shipped"), o(2, "2026-11-20", 500_000, "Shipped"), o(3, "2026-12-01", 300_000, "Purchased")];
  const ledger: LedgerEntry[] = [
    { id: 1, entry_date: "2026-11-10", kind: "advance", amount_jpy: 50_000, note: "Livraison" },
    { id: 2, entry_date: "2026-11-22", kind: "repayment", amount_jpy: 1_200_000, note: null },
    { id: 3, entry_date: "2026-12-01", kind: "advance", amount_jpy: 20_000, note: "Taxes Zonos" },
    { id: 4, entry_date: "2026-12-02", kind: "repayment", amount_jpy: 300_000, note: null },
  ];
  const { months, credit } = monthlyStatement(orders, ledger);
  assert.deepEqual(months.map((m) => [m.month, m.owed, m.settled, m.remaining, m.repaidDuringMonth]), [
    ["2026-11", 1_550_000, 1_500_000, 50_000, 1_200_000],
    ["2026-12", 320_000, 0, 320_000, 300_000],
  ]);
  assert.equal(credit, 0);
  // le total restant = solde global
  assert.equal(months.reduce((s, m) => s + m.remaining, 0), balance(1_800_000, ledger).due);
});

test("relevé par mois : trop remboursé = crédit, aucun mois négatif", () => {
  const { months, credit } = monthlyStatement([o(1, "2026-11-03", 100_000, "Shipped")], [{ id: 1, entry_date: "2026-11-30", kind: "repayment", amount_jpy: 150_000, note: null }]);
  assert.deepEqual(months.map((m) => [m.month, m.remaining]), [["2026-11", 0]]);
  assert.equal(credit, 50_000);
});
