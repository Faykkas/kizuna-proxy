import test from "node:test";
import assert from "node:assert/strict";
import { HOLIDAY_COPY } from "./holidayCopy.ts";
import { HOLIDAY_FROM, HOLIDAY_TO, LAST_SHIPPING, holidayNoticeOn } from "../lib/holidays.ts";

const LANGS = ["en", "fr", "ja", "es", "it", "de", "ko", "zh", "pt", "id", "vi", "nl"];

function leaves(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => leaves(x, `${path}.${k}`));
  return [];
}

test("Vacances : 12 langues, même structure, aucun texte vide", () => {
  assert.deepEqual(Object.keys(HOLIDAY_COPY).sort(), [...LANGS].sort());
  const ref = leaves(HOLIDAY_COPY.en).map(([p]) => p);
  for (const lang of LANGS) {
    const got = leaves(HOLIDAY_COPY[lang]);
    assert.deepEqual(got.map(([p]) => p), ref, `structure différente en ${lang}`);
    for (const [p, s] of got) assert.ok(s.trim().length > 0, `${lang}${p} est vide`);
  }
});

test("Vacances : les dates (11, 6 et 20) sont dans l'annonce et l'avis de chaque langue, et dans la config", () => {
  assert.equal(HOLIDAY_FROM, "2026-12-11");
  assert.equal(HOLIDAY_TO, "2027-01-06");
  assert.equal(LAST_SHIPPING, "2026-12-20");
  for (const lang of LANGS) {
    for (const key of ["bar", "request"] as const) {
      const s = HOLIDAY_COPY[lang][key];
      assert.match(s, /11/, `${lang}.${key} : 11 manquant`);
      assert.match(s, /20/, `${lang}.${key} : 20 manquant`);
      assert.match(s, /(^|\D)6(\D|$)/, `${lang}.${key} : 6 manquant`);
    }
  }
});

test("Vacances : l'avis s'éteint tout seul après le 6 janvier (heure de Tokyo)", () => {
  assert.equal(holidayNoticeOn(Date.parse("2026-12-10T10:00:00Z")), true);
  assert.equal(holidayNoticeOn(Date.parse("2027-01-06T14:00:00Z")), true); // 6 janv. 23:00 Tokyo
  assert.equal(holidayNoticeOn(Date.parse("2027-01-06T15:00:01Z")), false); // 7 janv. 00:00 Tokyo
});
