/** Preistabelle der Stadtseiten: nur die Preiszone ändert sich (Regionaler Preisindex), der Text drumherum ist je Stadt eigen. */
import type { Helpers } from './guide-types';
import type { Estimation, InterventionId, Zone, Horaire } from './engine/prix';
import { PROBLEME } from '../components/ps/PrixTool';

/** Eine Zelle: üblicher Preis, darunter der Betrag, ab dem man ablehnt, für dieselbe Kombination. */
export const cellule = (h: Helpers, e: Estimation) =>
  `${h.rng(e.bas, e.haut)}<br><span class="text-sm font-semibold text-navy-900">${h.lang === 'de' ? 'ablehnen über' : 'refuse above'} ${h.eur(e.alerte)}</span>`;

/** Die eine Regel der Grenze, eine Zeile unter jeder Preistabelle (Testeure plombier.fr 2026-11-23). */
export const regle = (h: Helpers) =>
  `<p class="-mt-4 mb-6 text-sm text-navy-800" data-regle>${h.lang === 'de' ? 'Ablehnen über: der teuerste veröffentlichte Preis plus 10 %. Mehr verlangt keine Firma, die ihre Preise veröffentlicht. Zuschläge sind schon drin.' : 'Refuse above: the dearest published price plus 10%. No firm that publishes its prices asks more. Surcharges are already included.'}</p>`;

/** Tabelle: Probleme × die vier Zeitfenster des Rechners, für eine Zone (überall dieselben vier, Testeure 2026-11-23). */
export const grilleVille = (h: Helpers, nom: string, zone: Zone, ids: InterventionId[] = h.M.INTERVENTIONS) =>
  h.table(
    h.lang === 'de' ? ['Ihr Problem', 'Montag bis Freitag 8–18 Uhr', 'Abends 18–22 Uhr oder samstags', 'Nachts (22 bis 8 Uhr, auch werktags)', 'Sonn- und Feiertag'] : ['Your problem', 'Weekdays 8 am–6 pm', 'Evening 6–10 pm or Saturday', 'Night 10 pm–8 am', 'Sunday and holiday'],
    ids.map((id) => [PROBLEME[id][h.lang], ...(['tag', 'abends', 'nachts', 'sonntag'] as Horaire[]).map((hr) => cellule(h, h.M.estimer(id, hr, zone)))]),
    h.lang === 'de' ? `${nom}: Gesamtpreis mit Anfahrt und Mehrwertsteuer, Schätzung 2026` : `${nom}: total price with call-out and VAT, 2026 estimate`,
    ['l', 'r', 'r', 'r', 'r'],
  ) + regle(h);

/** Schätzung einer Leistung für die Zone der Stadt. */
export const est = (h: Helpers, id: InterventionId, zone: Zone, horaire: Horaire = 'tag') => h.M.estimer(id, horaire, zone);

/** Chapô unique der Stadtseiten (Testeure, Runde 4): werktags Tür und Toilette, dann abends/samstags und nachts/sonntags. */
export const chapo = (h: Helpers, nom: string, zone: Zone, fokus?: 'rohr' | 'klempner') => {
  const de = h.lang === 'de', id: InterventionId = fokus === 'rohr' ? 'waschbecken' : fokus === 'klempner' ? 'rohrbruch' : 'tuer_zugefallen';
  const r = (hr: Horaire) => { const x = h.M.estimer(id, hr, zone); return h.rng(x.bas, x.haut); };
  const t = h.M.estimer('toilette', 'tag', zone), wc = h.rng(t.bas, t.haut);
  // Testeure Runde 7: ein Problem, drei Spannen (werktags, abends/samstags, nachts/sonn-/feiertags), dann der Rechner.
  const was = de ? { waschbecken: 'Waschbecken oder Spüle verstopft', rohrbruch: 'Rohr geplatzt', tuer_zugefallen: 'Tür zugefallen' }[id as 'waschbecken'] : { waschbecken: 'drain cleaning for a blocked sink', rohrbruch: 'burst pipe', tuer_zugefallen: 'door pulled shut' }[id as 'waschbecken'];
  const reste = zone === 'autre' ? (de ? ' (gleiche Preise wie im übrigen Deutschland)' : ' (same prices as the rest of Germany)') : '';
  return de
    ? `Notdienst in ${nom}${reste}, Preise für ${was}: Montag bis Freitag 8–18 Uhr ${r('tag')}, abends und samstags ${r('abends')}, nachts, sonn- und feiertags ${r('sonntag')}.${fokus === 'rohr' ? ` Toilette verstopft, werktags: ${wc}.` : ''} Ihr Preis für jetzt: Problem antippen.`
    : `Emergency trades in ${nom}${reste}, prices for ${was}: Monday to Friday 8 am–6 pm ${r('tag')}, evenings and Saturdays ${r('abends')}, at night, on Sundays and holidays ${r('sonntag')}.${fokus === 'rohr' ? ` Blocked toilet, weekdays: ${wc}.` : ''} Your price for right now: tap your problem.`;
};

