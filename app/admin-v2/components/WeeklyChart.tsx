import { formatJPY } from "../lib/money";
import { getL } from "../lib/lang-server";
import type { WeekCommission } from "../lib/commissions";

// Gains par semaine d'un mois : histogramme SVG pur (rendu serveur, aucun JavaScript côté navigateur).
// La semaine en cours est mise en avant ; sous chaque barre, les jours de la semaine (ex. « 2–8 »).
export default async function WeeklyChart({ weeks, today }: { weeks: WeekCommission[]; today: string }) {
  const { t, date } = await getL();
  const W = 760;
  const H = 240;
  const padL = 12;
  const padR = 12;
  const padT = 24;
  const padB = 34;
  const max = Math.max(...weeks.map((w) => w.total), 1);
  const step = max > 200_000 ? 50_000 : max > 50_000 ? 20_000 : 10_000;
  const top = Math.ceil((max * 1.12) / step) * step;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const slot = innerW / Math.max(weeks.length, 1);
  const barW = Math.min(70, slot * 0.6);
  const y = (v: number) => padT + innerH - (Math.max(v, 0) / top) * innerH;
  const label = (w: WeekCommission) => (w.start === w.end ? String(Number(w.start.slice(8))) : `${Number(w.start.slice(8))}–${Number(w.end.slice(8))}`);
  const summary = weeks.map((w) => `${date(w.start)} → ${date(w.end)} : ${formatJPY(w.total)}`).join(" ; ");

  return (
    <svg className="av2-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="av2-week-title av2-week-desc">
      <title id="av2-week-title">{t("Gains par semaine")}</title>
      <desc id="av2-week-desc">{summary}</desc>
      <line className="axis" x1={padL} x2={W - padR} y1={padT + innerH} y2={padT + innerH} />
      {weeks.map((w, i) => {
        const cx = padL + slot * i + slot / 2;
        const isNow = today >= w.start && today <= w.end;
        return (
          <g key={w.start}>
            <rect className={`bar${isNow ? " now" : ""}`} x={cx - barW / 2} y={y(w.total)} width={barW} height={Math.max(padT + innerH - y(w.total), 0)} rx={4} />
            <text className="value" x={cx} y={y(w.total) - 6} textAnchor="middle">
              {w.total === 0 ? "0" : w.total >= 1000 ? `${Math.round(w.total / 1000)}k` : String(w.total)}
            </text>
            <text x={cx} y={H - 14} textAnchor="middle">{label(w)}</text>
            {w.orderCount ? (
              <text x={cx} y={H - 1} textAnchor="middle" style={{ opacity: 0.7 }}>
                {t("{n} cmd", { n: w.orderCount })}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
