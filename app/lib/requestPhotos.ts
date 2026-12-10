// Formulaire « Demander un article » : contrôle des photos envoyées (facultatives). Fonctions pures, testées.
//
// Les photos sont réduites et ré-encodées en JPEG dans le navigateur (1280 px max, ce qui retire aussi les données EXIF
// comme la position GPS), puis envoyées avec la demande. Le serveur n'accepte que de vrais fichiers JPEG de moins de 1 Mo,
// 3 au maximum, et seulement après les contrôles anti-abus de la demande (5 demandes par heure et par email).

export const MAX_PHOTOS = 3;
export const MAX_PHOTO_BYTES = 1_000_000;
const PREFIX = "data:image/jpeg;base64,";

/** Vérifie une photo reçue (data URL JPEG) et renvoie ses octets, ou une erreur. */
export function parsePhotoDataUrl(input: unknown): { ok: true; bytes: Uint8Array } | { ok: false; error: string } {
  if (typeof input !== "string" || !input.startsWith(PREFIX)) return { ok: false, error: "Format de photo refusé." };
  const b64 = input.slice(PREFIX.length);
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64)) return { ok: false, error: "Photo illisible." };
  if ((b64.length * 3) / 4 > MAX_PHOTO_BYTES + 4) return { ok: false, error: "Photo trop lourde." };
  const bytes = Uint8Array.from(Buffer.from(b64, "base64"));
  // Un vrai JPEG commence par FF D8 FF et finit par FF D9.
  const n = bytes.length;
  if (n < 100 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff || bytes[n - 2] !== 0xff || bytes[n - 1] !== 0xd9) {
    return { ok: false, error: "Ce fichier n'est pas une photo JPEG." };
  }
  if (n > MAX_PHOTO_BYTES) return { ok: false, error: "Photo trop lourde." };
  return { ok: true, bytes };
}

/** Ajoute les liens des photos à la fin de la demande, pour l'admin et la notification. */
export function withPhotoLinks(items: string, urls: string[]): string {
  if (!urls.length) return items;
  return `${items}\n\nPhotos:\n${urls.join("\n")}`;
}
