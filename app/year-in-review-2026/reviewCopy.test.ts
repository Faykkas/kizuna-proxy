import test from "node:test";
import assert from "node:assert/strict";
import { REVIEW_COPY } from "./reviewCopy.ts";

const LANGS = ["en", "fr", "ja", "es", "it", "de", "ko", "zh", "pt", "id", "vi", "nl"];

function leaves(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => leaves(x, `${path}.${k}`));
  return [];
}

test("Rétrospective : 12 langues, même structure, aucun texte vide, 12 mois", () => {
  assert.deepEqual(Object.keys(REVIEW_COPY).sort(), [...LANGS].sort());
  const ref = leaves(REVIEW_COPY.en).map(([p]) => p);
  for (const lang of LANGS) {
    const c = REVIEW_COPY[lang];
    const got = leaves(c);
    assert.deepEqual(got.map(([p]) => p), ref, `structure différente en ${lang}`);
    for (const [p, s] of got) assert.ok(s.trim().length > 0, `${lang}${p} est vide`);
    assert.equal(c.months.length, 12);
    assert.equal(c.monthsShort.length, 12);
    assert.equal(c.timeline[2].when, "{month}", `${lang} : l'étape du mois record doit utiliser {month}`);
    assert.ok(!/\d/.test(c.timeline[2].text) && !c.timeline[2].text.includes("{n}"), `${lang} : aucun chiffre ne doit être affiché`);
    assert.match(c.timeline[4].text, /11/, `${lang} : date des vacances`);
  }
});
