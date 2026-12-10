// @ts-nocheck
"use client";

// Bande « vacances » de l'accueil et avis du formulaire de demande. Visibles jusqu'à la fin des vacances (lib/holidays.ts),
// puis disparaissent toutes seules. Affichés après le chargement (la date est lue dans le navigateur).

import { useEffect, useState } from "react";
import { holidayNoticeOn } from "../lib/holidays";
import { holidayCopy } from "./holidayCopy";

function useHolidayOn() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(holidayNoticeOn()), []);
  return on;
}

export function HolidayBand({ lang }) {
  const on = useHolidayOn();
  if (!on) return null;
  const c = holidayCopy(lang).band;
  return (
    <section className="hol-band-wrap">
      <div className="wrap">
        <div className="hol-band">
          <div className="hol-band-copy">
            <span className="hol-badge">🏮 {c.badge}</span>
            <h2>{c.title}</h2>
            <p>{c.desc}</p>
          </div>
          <div className="hol-band-btns">
            <a href="/holidays" className="btn btn-gold">{c.cta} →</a>
            <a href="/year-in-review-2026" className="btn btn-outline">{c.review}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HolidayNotice({ lang }) {
  const on = useHolidayOn();
  if (!on) return null;
  return (
    <div className="wrap">
      <p className="hol-notice" role="note">
        <span aria-hidden="true">🏮</span> {holidayCopy(lang).request} <a href="/holidays">→</a>
      </p>
    </div>
  );
}
