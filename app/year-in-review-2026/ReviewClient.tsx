// @ts-nocheck
"use client";

// Rétrospective 2026 (12 langues : reviewCopy.ts), sans aucun chiffre : le serveur n'envoie que le mois record,
// l'ordre des catégories les plus demandées et les pays les plus livrés (lib/yearReview.ts).
// Les noms de pays sont traduits dans le navigateur après le chargement (le serveur et le navigateur n'ont pas toujours
// les mêmes traductions) ; avant, le code du pays s'affiche.

import { useEffect, useState } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import AnnounceBar from "../components/AnnounceBar";
import { BackToTop, useScrollReveal } from "../components/ui";
import { useLang, useAnnounce } from "../components/useSiteState";
import { photoHead } from "../lib/pagePhotos";
import { reviewCopy } from "./reviewCopy";

const CAT_ICONS = { marketplaces: "🛍️", events: "🎟️", fashion: "👜", cards: "🃏", sneakers: "👟", anime: "🎮" };

export default function ReviewClient({ review }) {
  const { lang, t } = useLang();
  const c = reviewCopy(lang);
  const announce = useAnnounce();
  const [names, setNames] = useState(null);
  useScrollReveal();

  useEffect(() => {
    if (!review) return;
    try {
      const dn = new Intl.DisplayNames([lang || "en"], { type: "region" });
      setNames(Object.fromEntries(review.topCountries.map((code) => [code, dn.of(code) || code])));
    } catch {
      setNames(null);
    }
  }, [review, lang]);

  const monthName = (m) => (m ? `${c.months[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}` : "");
  const steps = c.timeline.map((s) => ({
    ...s,
    when: s.when === "{month}" ? monthName(review?.busiestMonth) : s.when,
  })).filter((s) => s.when);

  return (
    <>
      <AnnounceBar announce={announce} />
      <SiteNav />
      <main>
        <header className="page-head page-head-photo" style={photoHead("review2026")}>
          <div className="page-head-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">{t.pageHeroes?.home || "Home"}</a><span>/</span><span>{c.crumb}</span>
            </nav>
            <h1>{c.title} <em>{c.titleEm}</em></h1>
            <p>{c.lead}</p>
          </div>
        </header>

        <section className="section-sm">
          <div className="wrap rv-wrap">
            <h2 className="rv-h2">{c.timelineTitle}</h2>
            <ol className="rv-timeline">
              {steps.map((s) => (
                <li key={s.title}>
                  <span className="rv-when">{s.when}</span>
                  <strong>{s.title}</strong>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>

            {review && review.categories.length ? (
              <>
                <h2 className="rv-h2">{c.categoriesTitle}</h2>
                <ol className="rv-cats">
                  {review.categories.map((k, i) => (
                    <li key={k}><span className="rv-rank">{i + 1}</span><span aria-hidden="true">{CAT_ICONS[k]}</span> {c.categories[k]}</li>
                  ))}
                </ol>
              </>
            ) : null}

            {review && review.topCountries.length ? (
              <>
                <h2 className="rv-h2">{c.countriesTitle}</h2>
                <p className="rv-sub">{c.countriesText}</p>
                <ul className="rv-countries">
                  {review.topCountries.map((code) => (
                    <li key={code}>{names?.[code] || code}</li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="rv-thanks">
              <h2>{c.thanksTitle}</h2>
              <p>{c.thanksText}</p>
            </div>

            <div className="hol-cta">
              <div>
                <h2>{c.nextTitle}</h2>
                <p>{c.nextText}</p>
              </div>
              <div className="hol-cta-btns">
                <a className="btn btn-gold" href="/request">{c.ctaRequest} →</a>
                <a className="btn btn-outline" href="/holidays">{c.ctaHolidays}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter t={t} />
      <BackToTop />
    </>
  );
}
