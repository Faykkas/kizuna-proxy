import test from "node:test";
import assert from "node:assert/strict";
import { hasLinkOrPhoto, hasProductLink, parsePhotoDataUrl, withPhotoLinks, MAX_PHOTO_BYTES } from "./requestPhotos.ts";
import { REQUEST_COPY } from "../components/requestCopy.ts";

const jpeg = (size: number) => {
  const b = new Uint8Array(size);
  b[0] = 0xff; b[1] = 0xd8; b[2] = 0xff; b[size - 2] = 0xff; b[size - 1] = 0xd9;
  return "data:image/jpeg;base64," + Buffer.from(b).toString("base64");
};

test("demande : un lien OU une photo est obligatoire, un nom seul ne suffit pas", () => {
  assert.equal(hasLinkOrPhoto("", "the new Pikachu plush from Pokémon Center", 0), false);
  assert.equal(hasLinkOrPhoto("https://jp.mercari.com/item/m123", "", 0), true);
  assert.equal(hasLinkOrPhoto("", "voici le lien https://www.pokemoncenter-online.com/abc taille M", 0), true);
  assert.equal(hasLinkOrPhoto("", "Peluche Pikachu taille M", 1), true);
  assert.equal(hasProductLink("http://x", ""), false); // pas un vrai lien
  assert.equal(hasProductLink("mercari", ""), false);
});

test("demande : seules de vraies photos JPEG de moins de 1 Mo sont acceptées", () => {
  const ok = parsePhotoDataUrl(jpeg(2000));
  assert.ok(ok.ok && ok.bytes.length === 2000);
  assert.equal(parsePhotoDataUrl("data:image/png;base64,iVBORw0KGgo=").ok, false);
  assert.equal(parsePhotoDataUrl("data:image/jpeg;base64," + Buffer.from("<script>alert(1)</script>".repeat(10)).toString("base64")).ok, false);
  assert.equal(parsePhotoDataUrl(jpeg(MAX_PHOTO_BYTES + 5000)).ok, false);
  assert.equal(parsePhotoDataUrl(42).ok, false);
  assert.equal(parsePhotoDataUrl("data:image/jpeg;base64,@@@").ok, false);
});

test("demande : les liens des photos sont ajoutés à la fin du texte", () => {
  assert.equal(withPhotoLinks("Peluche", []), "Peluche");
  assert.equal(withPhotoLinks("Peluche", ["https://a/1.jpg", "https://a/2.jpg"]), "Peluche\n\nPhotos:\nhttps://a/1.jpg\nhttps://a/2.jpg");
});

const LANGS = ["en", "fr", "ja", "es", "it", "de", "ko", "zh", "pt", "id", "vi", "nl"];
function leaves(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => leaves(x, `${path}.${k}`));
  return [];
}
test("formulaire de demande : 12 langues, même structure, aucun texte vide, {email} et {phone} présents", () => {
  assert.deepEqual(Object.keys(REQUEST_COPY).sort(), [...LANGS].sort());
  const ref = leaves(REQUEST_COPY.en).map(([p]) => p);
  for (const lang of LANGS) {
    const got = leaves(REQUEST_COPY[lang]);
    assert.deepEqual(got.map(([p]) => p), ref, `structure différente en ${lang}`);
    for (const [p, s] of got) assert.ok(s.trim().length > 0, `${lang}${p} est vide`);
    assert.ok(REQUEST_COPY[lang].success.alt.includes("{email}") && REQUEST_COPY[lang].success.alt.includes("{phone}"), lang);
  }
});
