import test from "node:test";
import assert from "node:assert/strict";
import { yearReview } from "./yearReview.ts";

const o = (date: string, status: string, country: string | null, email: string | null, items: string, name = "Client") =>
  ({ status, delivery_country: country, client_name: name, client_email: email, purchase_date: date, items });

test("rétrospective : totaux de l'année, sans les commandes annulées, en attente ni commissions colis", () => {
  const r = yearReview([
    o("2026-03-09", "Delivered", "United States", "a@x.com", "mercari order"),
    o("2026-03-20", "Delivered", "america", "A@x.com ", "Coach bag"), // même client (email, casse ignorée)
    o("2026-09-02", "Shipped", "UK", "b@x.com", "AGF event reservation"),
    o("2026-09-03", "Purchased", "Germany", "c@x.com", "Pokémon Center order"),
    o("2026-09-04", "Purchased", "Japan", "d@x.com", "Nike order"), // Japon : pas compté dans les pays
    o("2026-09-05", "Cancelled", "France", "e@x.com", "mercari"),
    o("2026-09-06", "Pending", "France", "f@x.com", "mercari"),
    o("2026-09-07", "Delivered", null, null, "x", "COMISSION PACKING 7/9"),
    o("2025-12-31", "Delivered", "Spain", "g@x.com", "mercari"), // autre année
  ], "2026");
  assert.equal(r.orders, 5);
  assert.equal(r.customers, 4);
  assert.equal(r.returningCustomers, 1);
  assert.equal(r.shipped, 3);
  assert.equal(r.countries, 3); // US, GB, DE
  assert.deepEqual(r.topCountries, ["US", "DE", "GB"]);
  assert.equal(r.firstOrder, "2026-03-09");
  assert.deepEqual(r.busiestMonth, { month: "2026-09", count: 3 });
  assert.deepEqual(r.months, [{ month: "2026-03", count: 2 }, { month: "2026-09", count: 3 }]);
  assert.deepEqual([...r.categories].sort(), ["cards", "events", "fashion", "marketplaces", "sneakers"]);
});

test("rétrospective : année vide", () => {
  const r = yearReview([], "2026");
  assert.equal(r.orders, 0);
  assert.equal(r.busiestMonth, null);
  assert.deepEqual(r.categories, []);
});
