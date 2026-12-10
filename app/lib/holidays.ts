// Vacances de fin d'année de Kizuna. UN SEUL endroit pour les dates (annonce du haut, bande de l'accueil, page /holidays,
// avis sur le formulaire de demande). Tout s'éteint tout seul après HOLIDAY_NOTICE_END. Fonctions pures, testées.

export const HOLIDAY_FROM = "2026-12-11"; // début des vacances
export const HOLIDAY_TO = "2027-01-06"; // fin des vacances
export const LAST_SHIPPING = "2026-12-20"; // derniers envois de colis de l'année 2026
// L'annonce reste visible jusqu'à la fin du 6 janvier 2027, heure de Tokyo.
export const HOLIDAY_NOTICE_END_MS = Date.parse("2027-01-06T14:59:59Z");

/** L'avis de vacances doit-il être affiché ? (dès maintenant, jusqu'à la fin des vacances) */
export function holidayNoticeOn(now: number = Date.now()): boolean {
  return now <= HOLIDAY_NOTICE_END_MS;
}
