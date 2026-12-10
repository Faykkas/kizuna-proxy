// @ts-nocheck
"use client";

import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import AnnounceBar from "../components/AnnounceBar";
import RequestSection from "../components/sections/RequestSection";
import { BackToTop, useScrollReveal } from "../components/ui";
import { useLang, useAnnounce } from "../components/useSiteState";
import { HolidayNotice } from "../holidays/HolidayParts";

export default function RequestClient() {
  const { t, lang } = useLang();
  const announce = useAnnounce();
  useScrollReveal();

  return (
    <>
      <AnnounceBar announce={announce} />
      <SiteNav />
      <main>
        <HolidayNotice lang={lang} />
        <RequestSection t={t} asPage />
      </main>
      <SiteFooter t={t} />
      <BackToTop />
    </>
  );
}
