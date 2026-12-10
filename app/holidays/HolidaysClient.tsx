// @ts-nocheck
"use client";

// Page des vacances de fin d'année (11 décembre → 6 janvier). Textes : holidayCopy.ts (12 langues), dates : lib/holidays.ts.

import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import AnnounceBar from "../components/AnnounceBar";
import { BackToTop, useScrollReveal } from "../components/ui";
import { useLang, useAnnounce } from "../components/useSiteState";
import { photoHead } from "../lib/pagePhotos";
import { holidayCopy } from "./holidayCopy";

// ✉️ emails · 🛒 en ligne · 🏬 boutiques et événements · 📦 derniers envois · 🎪 Comiket / COMITIA
const ICONS = ["✉️", "🛒", "🏬", "📦", "🎪"];
const TONES = ["ok", "ok", "plan", "info", "off"];

export default function HolidaysClient() {
  const { lang, t } = useLang();
  const c = holidayCopy(lang).page;
  const announce = useAnnounce();
  useScrollReveal();

  return (
    <>
      <AnnounceBar announce={announce} />
      <SiteNav />
      <main>
        <header className="page-head page-head-photo" style={photoHead("holidays")}>
          <div className="page-head-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">{t.pageHeroes?.home || "Home"}</a><span>/</span><span>{c.crumb}</span>
            </nav>
            <h1>{c.title} <em>{c.titleEm}</em></h1>
            <p>{c.lead}</p>
          </div>
        </header>

        <section className="section-sm">
          <div className="wrap hol-wrap">
            <div className="hol-grid">
              {c.sections.map((s, i) => (
                <article key={s.title} className={`hol-card hol-${TONES[i]}`}>
                  <span className="hol-ico" aria-hidden="true">{ICONS[i]}</span>
                  <div>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="hol-cta">
              <div>
                <h2>{c.ctaTitle}</h2>
                <p>{c.ctaText}</p>
              </div>
              <div className="hol-cta-btns">
                <a className="btn btn-gold" href="/request">{c.ctaRequest} →</a>
                <a className="btn btn-outline" href="mailto:kizunaproxy@gmail.com">{c.ctaEmail}</a>
              </div>
            </div>

            <p className="hol-review"><a href="/year-in-review-2026">{c.review}</a></p>
          </div>
        </section>
      </main>
      <SiteFooter t={t} />
      <BackToTop />
    </>
  );
}
