/**
 * Schätzung des fairen Preises eines Notdienst-Einsatzes (params-2026.json).
 * Keine amtliche Gebührenordnung: wir gehen von VERÖFFENTLICHTEN Spannen aus (ADAC, Verbraucherzentralen, Preisportale).
 *  - üblicher Preis: Median der unteren → Median der oberen veröffentlichten Grenzen (Tagespreis, werktags 8–18 Uhr);
 *  - Zuschlag je Zeitfenster (abends, nachts, Sonn- und Feiertag) nur auf Arbeit und Anfahrt, nie auf das Material;
 *  - Top-7-Städte: × 1,11 (Regionaler Preisindex IW/BBSR);
 *  - « ablehnen über »: höchste veröffentlichte Grenze + 10 %, mit denselben Faktoren;
 *  - « Wucher-Bereich »: dreimal die Mitte des üblichen Preises (LG Essen, 15 S 263/18).
 * Üblicher Preis auf 5 € gerundet, Schwelle auf die nächsten 5 € aufgerundet (immer > oberer Preis).
 */
import { P } from './params';

export type InterventionId = keyof typeof P.interventions;
export type Gewerk = keyof typeof P.gewerke;
export type Horaire = keyof typeof P.horaires.creneaux;
export type Zone = 'top7' | 'autre';
/** Reihenfolge der Kacheln und Tabellen (Testeure Runde 8): Schlüssel, dann Wasserhahn vor Rohrbruch, dann Abfluss. */
export const INTERVENTIONS: InterventionId[] = ['tuer_zugefallen', 'tuer_abgeschlossen', 'zylinder', 'kleinreparatur', 'rohrbruch', 'rohr_undicht', 'waschbecken', 'toilette', 'hauptleitung'];
export const HORAIRES = Object.keys(P.horaires.creneaux) as Horaire[];
export const GEWERKE = Object.keys(P.gewerke) as Gewerk[];
export const gewerkVon = (id: InterventionId) => P.interventions[id].gewerk as Gewerk;
export const interventionsDe = (g: Gewerk) => INTERVENTIONS.filter((id) => gewerkVon(id) === g);

export interface Estimation {
  intervention: InterventionId;
  horaire: Horaire;
  zone: Zone;
  /** Üblicher Gesamtpreis inkl. MwSt. und Anfahrt. */
  bas: number;
  haut: number;
  /** Darüber: ablehnen (über allen veröffentlichten Preisen). */
  alerte: number;
  /** Ab hier haben Gerichte ähnliche Verträge als sittenwidrig gekippt. */
  wucher: number;
  nbSources: number;
  /** Spanne ganz oder teilweise von uns geschätzt (nicht direkt veröffentlicht). */
  estimation: boolean;
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const c = (x: number) => Math.round(x * 100) / 100;
export const arrondi = (x: number) => Math.round(c(x) / P.arrondi_eur) * P.arrondi_eur;
const plafond = (x: number) => Math.ceil(c(x) / P.arrondi_eur) * P.arrondi_eur;

/** Veröffentlichte Tagespreise einer Leistung. */
export const publies = (id: InterventionId) => P.interventions[id].prix;
const mat = (id: InterventionId) => {
  const i = P.interventions[id] as { material_min?: number; material_max?: number };
  return { min: i.material_min ?? 0, max: i.material_max ?? 0 };
};
/** Zuschlag nur auf den Teil ohne Material (Verbraucherzentrale). */
const zuschlag = (preis: number, material: number, f: number) => (preis - material) * f + material;

export function estimer(id: InterventionId, horaire: Horaire = 'tag', zone: Zone = 'autre'): Estimation {
  const prix = publies(id);
  if (!prix?.length) throw new Error(`unbekannte Leistung: ${id}`);
  const f = P.horaires.creneaux[horaire];
  if (!f) throw new Error(`unbekanntes Zeitfenster: ${horaire}`);
  const z = P.zones[zone];
  const m = mat(id);
  const bas = arrondi(zuschlag(median(prix.map((p) => p.min)), m.min, f.bas) * z);
  const haut = arrondi(zuschlag(median(prix.map((p) => p.max)), m.max, f.haut) * z);
  const max = Math.max(...prix.map((p) => p.max));
  return {
    intervention: id, horaire, zone, bas, haut,
    alerte: plafond(zuschlag(max * (1 + P.marge_refus), m.max, f.haut) * z),
    wucher: plafond(((bas + haut) / 2) * P.wucher.facteur),
    nbSources: prix.length,
    estimation: !!(P.interventions[id] as { estimation?: boolean }).estimation,
  };
}

export type Verdict = 'bas' | 'juste' | 'eleve' | 'anormal';
/** Wo liegt ein genannter (oder berechneter) Preis im Vergleich zur Schätzung? */
export function juger(prixAnnonce: number, e: Estimation): Verdict {
  if (prixAnnonce > e.alerte) return 'anormal';
  if (prixAnnonce > e.haut) return 'eleve';
  if (prixAnnonce < e.bas) return 'bas';
  return 'juste';
}

export type MentionId = (typeof P.devis.mentions)[number]['id'];
export const MENTIONS = P.devis.mentions.map((m) => m.id) as MentionId[];
/** Fehlende Punkte der Prüfliste, in der Reihenfolge der Liste. */
export const mentionsManquantes = (presentes: Iterable<string>) => {
  const s = new Set(presentes);
  return MENTIONS.filter((m) => !s.has(m));
};

/**
 * Die Schwelle « ablehnen über », Schritt für Schritt, für die Methodenseite: jeder Schritt ist ein Betrag,
 * den ein Leser nachrechnen kann.
 */
export function etapesSeuil(id: InterventionId, horaire: Horaire = 'tag', zone: Zone = 'autre') {
  const max = Math.max(...publies(id).map((p) => p.max));
  const marge = c(max * P.marge_refus);
  const m = mat(id).max;
  const f = P.horaires.creneaux[horaire].haut;
  const avecZuschlag = c(zuschlag(max + marge, m, f));
  const stadt = c(avecZuschlag * (P.zones[zone] - 1));
  const brut = c(avecZuschlag + stadt);
  return { max, marge, zuschlag: c(avecZuschlag - max - marge), stadt, brut, seuil: plafond(brut) };
}
