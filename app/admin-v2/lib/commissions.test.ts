// Lancer : node --test app/admin-v2/lib/commissions.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { computeCommissions, currentMonthJst, lastMonths, monthWeeks, weeklyCommissions } from "./commissions.ts";

test("ignore Pending et Cancelled, groupe par mois de purchase_date", () => {
  const r = computeCommissions(
    [
      { status: "Purchased", purchase_date: "2026-10-03", service_fee_jpy: 11200 },
      { status: "Delivered", purchase_date: "2026-10-20", service_fee_jpy: 800 },
      { status: "Pending", purchase_date: "2026-10-05", service_fee_jpy: 5000 },
      { status: "Cancelled", purchase_date: "2026-10-06", service_fee_jpy: 7000 },
      { status: "Purchased", purchase_date: "2026-09-28", service_fee_jpy: 9000 },
      { status: "Purchased", purchase_date: null, service_fee_jpy: 1234 },
    ],
    [],
  );
  assert.deepEqual(
    r.months.map((m) => [m.month, m.total, m.orderCount]),
    [["2026-09", 9000, 1], ["2026-10", 12000, 2]],
  );
});

test("une commande à 0 ¥ de frais est comptée", () => {
  const r = computeCommissions([{ status: "Purchased", purchase_date: "2026-10-01", service_fee_jpy: 0 }], []);
  assert.equal(r.months[0].orderCount, 1);
  assert.equal(r.months[0].total, 0);
});

test("marge PayPal = facturé − réel, par mois de paid_at, négative possible", () => {
  const r = computeCommissions([], [
    { paid_at: "2026-10-06T01:04:59.633+00:00", paypal_fee_jpy: 890, paypal_real_fee_jpy: 685 },
    { paid_at: "2026-10-09T15:30:48.039+00:00", paypal_fee_jpy: 99, paypal_real_fee_jpy: 112 },
    { paid_at: "2026-10-10T00:00:00+00:00", paypal_fee_jpy: 500, paypal_real_fee_jpy: null }, // frais réel inconnu
    { paid_at: "2026-10-11T00:00:00+00:00", paypal_fee_jpy: 0, paypal_real_fee_jpy: 0 },
  ]);
  assert.equal(r.months.length, 1);
  assert.equal(r.months[0].paypalMargin, 205 - 13);
  assert.equal(r.months[0].total, 192);
});

test("montants non entiers : signalés dans anomalies, jamais silencieux", () => {
  const r = computeCommissions([{ status: "Purchased", purchase_date: "2026-10-01", service_fee_jpy: 100.5 }], []);
  assert.equal(r.anomalies.length, 1);
  assert.equal(r.months[0].serviceFees, 101);
});

test("mois courant à Tokyo : 20h UTC le 30 sept = 1er octobre à Tokyo", () => {
  assert.equal(currentMonthJst(new Date("2026-09-30T20:00:00Z")), "2026-10");
  assert.equal(currentMonthJst(new Date("2026-09-30T14:59:00Z")), "2026-09");
});

test("lastMonths enjambe l'année", () => {
  assert.deepEqual(lastMonths("2026-02", 4), ["2025-11", "2025-12", "2026-01", "2026-02"]);
});

test("commission package : gagnée mais pas comptée comme commande", () => {
  const r = computeCommissions(
    [
      { client_name: "Jeffrey", status: "Purchased", purchase_date: "2026-10-03", service_fee_jpy: 10000 },
      { client_name: "COMISSION PACKING 04/1", status: "Delivered", purchase_date: "2026-10-04", service_fee_jpy: 2950 },
      { client_name: "Comission PACKAGE WEEK", status: "Delivered", purchase_date: "2026-10-12", service_fee_jpy: 3250 },
    ],
    [],
  );
  const m = r.months[0];
  assert.equal(m.total, 16200); // les gains incluent les commissions colis
  assert.equal(m.orderCount, 1); // une seule vraie commande
  assert.equal(m.packageCount, 2);
  assert.equal(m.packageCommission, 6200);
});

test("semaines d'un mois : lundi → dimanche, coupées aux bornes du mois", () => {
  assert.deepEqual(monthWeeks("2026-11").map((w) => `${w.start.slice(8)}-${w.end.slice(8)}`), ["01-01", "02-08", "09-15", "16-22", "23-29", "30-30"]);
  assert.deepEqual(monthWeeks("2026-12").map((w) => `${w.start.slice(8)}-${w.end.slice(8)}`), ["01-06", "07-13", "14-20", "21-27", "28-31"]);
  assert.deepEqual(monthWeeks("2027-02").map((w) => `${w.start.slice(8)}-${w.end.slice(8)}`), ["01-07", "08-14", "15-21", "22-28"]);
});

test("gains par semaine : même formule que le mois, la somme des semaines = le total du mois", () => {
  const orders = [
    { status: "Shipped", purchase_date: "2026-11-01", service_fee_jpy: 4000, item_price_jpy: 35200, client_name: "A" },
    { status: "Purchased", purchase_date: "2026-11-05", service_fee_jpy: 16170, item_price_jpy: 1, client_name: "B" },
    { status: "Pending", purchase_date: "2026-11-05", service_fee_jpy: 9999, item_price_jpy: 1, client_name: "C" }, // pas gagné
    { status: "Delivered", purchase_date: "2026-11-30", service_fee_jpy: 3000, item_price_jpy: 1, client_name: "D" },
    { status: "Delivered", purchase_date: "2026-11-12", service_fee_jpy: 500, item_price_jpy: 0, client_name: "COMISSION PACKING 12/11" },
    { status: "Shipped", purchase_date: "2026-10-31", service_fee_jpy: 7000, item_price_jpy: 1, client_name: "E" }, // autre mois
  ];
  const links = [
    { paid_at: "2026-11-06T10:00:00Z", paypal_fee_jpy: 2352, paypal_real_fee_jpy: 1744 },
    { paid_at: "2026-11-23T10:00:00Z", paypal_fee_jpy: 600, paypal_real_fee_jpy: null }, // frais réel inconnu : ignoré
  ];
  const { weeks, total } = weeklyCommissions(orders, links, "2026-11");
  assert.deepEqual(weeks.map((w) => w.total), [4000, 16170 + 608, 500, 0, 0, 3000]);
  assert.equal(weeks[2].orderCount, 0); // la commission colis ne compte pas comme commande
  const month = computeCommissions(orders, links).months.find((m) => m.month === "2026-11");
  assert.equal(total, month?.total);
});
