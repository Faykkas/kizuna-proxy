import Link from "next/link";
import { requireAccess } from "../lib/access";
import { createServerSupabase } from "../lib/supabase-server";
import { getL } from "../lib/lang-server";
import { computeCommissions, currentMonthJst, lastMonths, weeklyCommissions } from "../lib/commissions";
import { countNewRequests, countPendingLinks, loadOrdersForStats, loadPaidLinks } from "../lib/queries";
import { loadEntitiesSafe, loadMayukoLedgerSafe, loadPurchasesSafe } from "../lib/queriesAccounting";
import { FALLBACK_START, balance, repayableOrders } from "../lib/mayuko";
import { entityOn, purchasesTotal } from "../lib/accounting";
import { MONTHLY_GOAL_JPY, NEXT_GOAL_JPY, BASE } from "../lib/config";
import { formatJPY, percentOf } from "../lib/money";
import { isActiveStatus } from "../lib/status";
import { isCommissionPackage } from "../../lib/commissionPackage.ts";
import { DataError, PageHead, ReadOnlyTag, SoonCard, StaffNotice, StatCard, Tag } from "../components/ui";
import CommissionChart from "../components/CommissionChart";
import WeeklyChart from "../components/WeeklyChart";

export async function generateMetadata() {
  const { t } = await getL();
  return { title: `${t("Tableau de bord")} — ${t("Administration Kizuna")}` };
}

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ semaines?: string }> }) {
  // Les lectures démarrent tout de suite, en même temps que la vérification d'accès (la RLS protège les données quoi qu'il arrive).
  const dataP = createServerSupabase().then((sb) => Promise.all([loadOrdersForStats(sb), loadPaidLinks(sb), countPendingLinks(sb), countNewRequests(sb).catch(() => 0), loadEntitiesSafe(sb).catch(() => []), loadMayukoLedgerSafe(sb).catch(() => ({ available: false, rows: [] })), loadPurchasesSafe(sb).catch(() => ({ available: false, rows: [] }))]));
  dataP.catch(() => {});
  const access = await requireAccess();
  const L = await getL();
  const { t } = L;
  const month = currentMonthJst();

  if (access.role === "staff") {
    return (
      <>
        <PageHead title={t("Tableau de bord")} subtitle={L.monthLabel(month)} tags={<ReadOnlyTag />} />
        <StaffNotice />
      </>
    );
  }

  let data;
  try {
    const [orders, links, pendingLinks, newRequests, entities, ledger, purchases] = await dataP;
    data = { orders, links, pendingLinks, newRequests, entities, ledger, purchases };
  } catch (e) {
    return (
      <>
        <PageHead title={t("Tableau de bord")} subtitle={L.monthLabel(month)} tags={<ReadOnlyTag />} />
        <DataError message={(e as Error).message} />
      </>
    );
  }

  const { orders, links, pendingLinks, newRequests, entities, ledger, purchases } = data;
  const report = computeCommissions(orders, links);
  const byMonth = new Map(report.months.map((m) => [m.month, m]));
  const now = byMonth.get(month);
  const monthTotal = now?.total ?? 0;
  // Achats ponctuels du mois (cartons, stock…) : déduits pour donner ce qui reste vraiment.
  const monthPurchases = purchasesTotal(purchases.rows, month);
  const year = month.slice(0, 4);
  const yearTotal = report.months.filter((m) => m.month.startsWith(year)).reduce((s, m) => s + m.total, 0);

  const chart = lastMonths(month, 12).map((m) => ({ month: m, total: byMonth.get(m)?.total ?? 0 }));

  // Gains par semaine : mois choisi (?semaines=AAAA-MM), sinon le mois en cours. Boutons pour chaque mois avec des gains.
  const sp = await searchParams;
  const weekMonths = [...new Set([...report.months.map((m) => m.month), month])].sort();
  const weekMonth = /^\d{4}-\d{2}$/.test(sp.semaines ?? "") && weekMonths.includes(sp.semaines!) ? sp.semaines! : month;
  const weekly = weeklyCommissions(orders, links, weekMonth);
  const todayJst = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  const bestWeek = weekly.weeks.reduce((b, w) => (w.total > b.total ? w : b), weekly.weeks[0]);
  const years = [...new Set(report.months.map((m) => m.month.slice(0, 4)))];
  const perYear = years.map((y) => ({
    year: y,
    total: report.months.filter((m) => m.month.startsWith(y)).reduce((s, m) => s + m.total, 0),
  }));

  // Cumul de l'année réparti par entité fiscale (Mayuko jusqu'à la reprise, Samuel ensuite). Seulement si des dates de bascule sont confirmées.
  const datedEntities = entities
    .filter((e) => e.active_from || e.active_to)
    .sort((a, b) => (a.active_from ?? "").localeCompare(b.active_from ?? ""));
  const split = datedEntities.map((e) => {
    const total = report.months.filter((m) => m.month.startsWith(year) && entityOn(`${m.month}-01`, entities) === e.name).reduce((sum, m) => sum + m.total, 0);
    const label = e.active_from && e.active_to
      ? t("{name} du {a} au {b}", { name: e.name, a: L.date(e.active_from), b: L.date(e.active_to) })
      : e.active_to
        ? t("{name} jusqu'au {d}", { name: e.name, d: L.date(e.active_to) })
        : t("{name} depuis le {d}", { name: e.name, d: L.date(e.active_from) });
    return { name: e.name, label, total };
  });

  // Ce qui reste à rembourser à Mayuko (achats avancés depuis la reprise − remboursements), si le registre est activé.
  const mayukoSince = entities.find((e) => e.name === "Samuel")?.active_from ?? FALLBACK_START;
  const mayukoDue = ledger.available
    ? balance(repayableOrders(orders, mayukoSince).reduce((sum, o) => sum + Math.round(o.item_price_jpy ?? 0), 0), ledger.rows).due
    : null;

  // Commandes actives = ni livrées ni annulées, avec le détail par statut.
  // Les « commission package » sont des gains, pas des commandes : jamais comptées ici.
  const realOrders = orders.filter((o) => !isCommissionPackage(o));
  const active = realOrders.filter((o) => isActiveStatus(o.status));
  const byStatus = new Map<string, number>();
  active.forEach((o) => byStatus.set(o.status ?? "—", (byStatus.get(o.status ?? "—") ?? 0) + 1));
  const statusRows = [...byStatus.entries()].sort((a, b) => b[1] - a[1]);

  const pending = realOrders.filter((o) => o.status === "Pending").length;
  const actionRequired = realOrders.filter((o) => o.status === "Action Required").length;
  const shippingDue = realOrders.filter((o) => o.status !== "Cancelled" && (o.shipping_cost_jpy ?? 0) > 0 && !o.shipping_paid);
  const shippingDueTotal = shippingDue.reduce((s, o) => s + (o.shipping_cost_jpy ?? 0), 0);

  const goalPct = percentOf(monthTotal, MONTHLY_GOAL_JPY);
  const nextPct = percentOf(monthTotal, NEXT_GOAL_JPY);
  const remaining = Math.max(MONTHLY_GOAL_JPY - monthTotal, 0);

  return (
    <>
      <PageHead
        title={t("Tableau de bord")}
        subtitle={<span style={{ textTransform: "capitalize" }}>{L.monthLabel(month)}</span>}
        tags={
          <>
            <ReadOnlyTag />
            <Tag kind="prov">{t("Chiffres provisoires")}</Tag>
          </>
        }
      />

      <div className="av2-grid cols-4">
        <StatCard
          label={t("Commissions du mois")}
          tag={<Tag kind="prov">{t("provisoire")}</Tag>}
          value={formatJPY(monthTotal)}
          sub={
            <>
              {t("Frais de service {a} + marge PayPal {b}", { a: formatJPY(now?.serviceFees ?? 0), b: formatJPY(now?.paypalMargin ?? 0) })}
              {(now?.packageCommission ?? 0) > 0 ? (
                <>
                  <br />
                  {t("dont commissions colis {x} (déjà incluses)", { x: formatJPY(now?.packageCommission ?? 0) })}
                </>
              ) : null}
              <br />
              {t("Hors prix d'achat des articles.")}
              {monthPurchases > 0 ? (
                <>
                  <br />
                  <Link className="av2-link" href={`${BASE}/comptabilite#achats`}>{t("Achats du mois : −{x}", { x: formatJPY(monthPurchases) })}</Link>
                  {" → "}
                  <strong>{t("net {x}", { x: formatJPY(monthTotal - monthPurchases) })}</strong>
                </>
              ) : null}
            </>
          }
        />

        <div className="av2-card">
          <div className="av2-label">{t("Objectif mensuel")}</div>
          <div className="av2-value">{goalPct} %</div>
          <div className={`av2-progress${goalPct >= 100 ? " done" : ""}`} role="progressbar" aria-valuenow={Math.min(goalPct, 100)} aria-valuemin={0} aria-valuemax={100} aria-label={t("Progression vers l'objectif mensuel")}>
            <span style={{ width: `${Math.min(goalPct, 100)}%` }} />
          </div>
          <div className="av2-sub">
            {goalPct >= 100
              ? t("Objectif atteint sur {y}", { y: formatJPY(MONTHLY_GOAL_JPY) })
              : t("Reste {x} sur {y}", { x: formatJPY(remaining), y: formatJPY(MONTHLY_GOAL_JPY) })}
            <br />
            {t("Étape suivante {a} : {b} %", { a: formatJPY(NEXT_GOAL_JPY), b: nextPct })}
          </div>
        </div>

        <StatCard
          label={t("Commandes actives")}
          value={active.length}
          sub={
            statusRows.length ? (
              <>
                {statusRows.slice(0, 3).map(([s, n]) => t("{n} {label}", { n, label: L.statusLabel(s).toLowerCase() })).join(" · ")}
                <br />
                {t("Hors livrées et annulées.")}
              </>
            ) : (
              t("Aucune commande active.")
            )
          }
        />

        <StatCard
          label={t("Cumul {year}", { year })}
          tag={<Tag kind="prov">{t("provisoire")}</Tag>}
          value={formatJPY(yearTotal)}
          sub={
            split.length > 0 ? (
              <>
                {split.map((x) => (
                  <div key={x.name}>{t("{label} : {amount}", { label: x.label, amount: formatJPY(x.total) })}</div>
                ))}
              </>
            ) : (
              t("Commissions de l'année en cours.")
            )
          }
        />
      </div>

      <div className="av2-card" id="semaines">
        <div className="av2-head" style={{ marginBottom: "0.5rem" }}>
          <div>
            <h2>
              {t("Gains par semaine")} — <span style={{ textTransform: "capitalize" }}>{L.monthLabel(weekMonth)}</span>
            </h2>
            <p className="av2-sub">
              {t("Total du mois : {x}", { x: formatJPY(weekly.total) })}
              {bestWeek && bestWeek.total > 0 ? <> · {t("meilleure semaine : {a} → {b} ({x})", { a: L.date(bestWeek.start), b: L.date(bestWeek.end), x: formatJPY(bestWeek.total) })}</> : null}
            </p>
          </div>
        </div>
        <div className="av2-filters" role="navigation" aria-label={t("Choix du mois")} style={{ marginBottom: "0.6rem" }}>
          {weekMonths.map((m) => (
            <Link key={m} className={m === weekMonth ? "av2-btn" : "av2-btn ghost"} href={`${BASE}?semaines=${m}#semaines`} style={{ textTransform: "capitalize" }}>
              {L.monthShort(m)} {m.slice(2, 4)}
            </Link>
          ))}
        </div>
        <WeeklyChart weeks={weekly.weeks} today={todayJst} />
        <details style={{ marginTop: "0.6rem" }}>
          <summary style={{ cursor: "pointer", color: "var(--av2-muted)", fontSize: "0.88rem" }}>{t("Voir les chiffres")}</summary>
          <div className="av2-tablewrap" style={{ marginTop: "0.6rem" }}>
            <table className="av2-table">
              <thead>
                <tr>
                  <th>{t("Semaine")}</th>
                  <th className="r">{t("Frais de service")}</th>
                  <th className="r">{t("Marge PayPal")}</th>
                  <th className="r">{t("Total")}</th>
                  <th className="r">{t("Commandes")}</th>
                </tr>
              </thead>
              <tbody>
                {weekly.weeks.map((w) => (
                  <tr key={w.start}>
                    <td>{t("{a} → {b}", { a: L.date(w.start), b: L.date(w.end) })}</td>
                    <td className="r">{formatJPY(w.serviceFees)}</td>
                    <td className="r">{formatJPY(w.paypalMargin)}</td>
                    <td className="r"><strong>{formatJPY(w.total)}</strong></td>
                    <td className="r">{w.orderCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      <div className="av2-grid cols-2" style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}>
        <div className="av2-card">
          <h2>{t("Commissions mensuelles — 12 derniers mois")}</h2>
          <CommissionChart points={chart} goal={MONTHLY_GOAL_JPY} currentMonth={month} />
          <details style={{ marginTop: "0.6rem" }}>
            <summary style={{ cursor: "pointer", color: "var(--av2-muted)", fontSize: "0.88rem" }}>{t("Voir les chiffres")}</summary>
            <div className="av2-tablewrap" style={{ marginTop: "0.6rem" }}>
              <table className="av2-table">
                <thead>
                  <tr>
                    <th>{t("Mois")}</th>
                    <th className="r">{t("Frais de service")}</th>
                    <th className="r">{t("Marge PayPal")}</th>
                    <th className="r">{t("Total")}</th>
                    <th className="r">{t("Commandes")}</th>
                    <th className="r">{t("Commissions colis")}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...report.months].reverse().map((m) => (
                    <tr key={m.month}>
                      <td style={{ textTransform: "capitalize" }}>{L.monthLabel(m.month)}</td>
                      <td className="r">{formatJPY(m.serviceFees)}</td>
                      <td className="r">{formatJPY(m.paypalMargin)}</td>
                      <td className="r">
                        <strong>{formatJPY(m.total)}</strong>
                      </td>
                      <td className="r">{m.orderCount}</td>
                      <td className="r">{m.packageCommission > 0 ? `${formatJPY(m.packageCommission)} (${m.packageCount})` : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>

        <div className="av2-card">
          <h2>{t("À traiter")}</h2>
          <ul className="av2-list">
            <li>
              <Link href={`${BASE}/demandes?statut=new`}>{t("Demandes du site à traiter")}</Link>
              <span className="av2-num">{newRequests}</span>
            </li>
            <li>
              <Link href={`${BASE}/liens-de-paiement?statut=pending`}>{t("Liens de paiement en attente")}</Link>
              <span className="av2-num">{pendingLinks}</span>
            </li>
            <li>
              <Link href={`${BASE}/commandes?statut=Pending`}>{t("Commandes « demande reçue »")}</Link>
              <span className="av2-num">{pending}</span>
            </li>
            <li>
              <Link href={`${BASE}/commandes?statut=Action+Required`}>{t("Action requise")}</Link>
              <span className="av2-num">{actionRequired}</span>
            </li>
            {mayukoDue != null ? (
              <li>
                <Link href={`${BASE}/remboursements`}>{t("À rembourser à Mayuko")}</Link>
                <span className="av2-num">{formatJPY(mayukoDue)}</span>
              </li>
            ) : null}
            <li>
              <span>
                {t("Livraison à payer")}
                <small style={{ display: "block", color: "var(--av2-muted)" }}>{t("{x} au total", { x: formatJPY(shippingDueTotal) })}</small>
              </span>
              <span className="av2-num">{shippingDue.length}</span>
            </li>
          </ul>

          <h2 style={{ margin: "1.1rem 0 0.4rem" }}>{t("Par année")}</h2>
          <ul className="av2-list">
            {perYear.map((y) => (
              <li key={y.year}>
                <span>
                  {y.year}
                  {y.year === year && split.length > 0
                    ? split.map((x) => (
                        <small key={x.name} style={{ display: "block", color: "var(--av2-muted)" }}>
                          {t("{label} : {amount}", { label: x.label, amount: formatJPY(x.total) })}
                        </small>
                      ))
                    : null}
                </span>
                <span className="av2-num">{formatJPY(y.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 style={{ margin: "0.4rem 0 0.7rem" }}>{t("Finances — registre à venir")}</h2>
        <div className="av2-grid cols-3">
          <SoonCard title={t("Dépenses")} phase={t("Phase 1")}>
            {t("Nécessite le registre financier. Rien n'est affiché tant que les vraies dépenses ne sont pas saisies.")}
          </SoonCard>
          <SoonCard title={t("Marge nette")} phase={t("Phase 1")}>
            {t("Commissions encaissées moins dépenses et frais, par entité fiscale.")}
          </SoonCard>
          <SoonCard title={t("Trésorerie")} phase={t("Phase 1")}>
            {t("Demande les soldes d'ouverture de chaque compte (PayPal, banque), à fournir par vous.")}
          </SoonCard>
        </div>
      </div>

      <p style={{ color: "var(--av2-muted)", fontSize: "0.82rem" }}>
        {t("Méthode : même formule que l'onglet Stats de l'ancienne admin (commandes hors « Demande reçue » et « Annulé », plus marge PayPal des liens payés dont les frais réels sont connus). Les mois suivent la date d'achat (commandes) et la date de paiement (marge PayPal, UTC). Le registre de la phase 1 distinguera commissions prévues, facturées, encaissées et remboursées.")}
        {report.anomalies.length
          ? ` ${t("{n} anomalie(s) de montant détectée(s) : {list}.", { n: report.anomalies.length, list: report.anomalies.slice(0, 3).join(" ; ") })}`
          : ""}
      </p>
    </>
  );
}
