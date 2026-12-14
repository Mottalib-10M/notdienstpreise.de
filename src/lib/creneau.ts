/** « Wann? » nach der Uhr des Besuchers: werktags 8–18 Uhr → tagsüber; Mo–Fr 18–22 Uhr und Samstag 8–22 Uhr → abends;
 *  22–8 Uhr → nachts; Sonntag und bundesweite Feiertage → Sonn- und Feiertag. */
import type { Horaire } from './engine/prix';
import { P } from './engine/params';

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
/** Ostersonntag (Gauß/Meeus, gregorianisch). */
export function ostern(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
// shortcut: nur die 9 bundesweiten Feiertage; Landesfeiertage (Fronleichnam, Reformationstag…) zählen als normaler Tag. Bei Bedarf nach Bundesland ergänzen.
const NOMS = { de: ['Neujahr', 'Karfreitag', 'Ostermontag', 'Tag der Arbeit', 'Christi Himmelfahrt', 'Pfingstmontag', 'Tag der Deutschen Einheit', '1. Weihnachtstag', '2. Weihnachtstag'],
  en: ['New Year’s Day', 'Good Friday', 'Easter Monday', 'Labour Day', 'Ascension Day', 'Whit Monday', 'German Unity Day', 'Christmas Day', 'Boxing Day'] };
export function feiertage(y: number): string[] {
  const o = ostern(y);
  const rel = (n: number) => { const d = new Date(o); d.setDate(d.getDate() + n); return iso(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  return [iso(y, 1, 1), rel(-2), rel(1), iso(y, 5, 1), rel(39), rel(50), iso(y, 10, 3), iso(y, 12, 25), iso(y, 12, 26)];
}
/** Name des bundesweiten Feiertags oder null. */
export const feiertagName = (d: Date, l: 'de' | 'en') => { const i = feiertage(d.getFullYear()).indexOf(iso(d.getFullYear(), d.getMonth() + 1, d.getDate())); return i < 0 ? null : NOMS[l][i]; };
export const istFeiertag = (d: Date) => feiertagName(d, 'de') !== null;

export const creneau = (d: Date): Horaire => {
  const { debut_jour, fin_jour, debut_nuit } = P.horaires.heures;
  const jour = d.getDay(), h = d.getHours();
  if (jour === 0 || istFeiertag(d)) return 'sonntag';
  if (h >= debut_nuit || h < debut_jour) return 'nachts';
  if (jour === 6 || h >= fin_jour) return 'abends';
  return 'tag';
};

const JOURS = { de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
/** « Freitag, 18:30 » / « Friday 6:30 pm »; an Feiertagen dessen Name: « Ostermontag, 10:00 ». */
export const maintenant = (d: Date, l: 'de' | 'en') => {
  const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0'), jour = feiertagName(d, l) ?? JOURS[l][d.getDay()];
  return l === 'de' ? `${jour}, ${String(h).padStart(2, '0')}:${m}` : `${jour} ${h % 12 || 12}:${m} ${h < 12 ? 'am' : 'pm'}`;
};

/** Nächster Werktag mit Tagestarif (Mo–Fr, kein bundesweiter Feiertag): heute, wenn es vor 8 Uhr an einem Werktag ist, sonst ab morgen. */
export function prochainOuvre(d: Date): Date {
  const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (d.getHours() < P.horaires.heures.debut_jour ? 0 : 1));
  while (n.getDay() === 0 || n.getDay() === 6 || istFeiertag(n)) n.setDate(n.getDate() + 1);
  return n;
}
/** « Nächster Werktag (Montag) » + « Samstag gilt derselbe Tarif wie jetzt. » wenn morgen Samstag ist und jetzt schon Abendtarif gilt. */
export function texteOuvre(d: Date, l: 'de' | 'en') {
  const o = prochainOuvre(d), jour = JOURS[l][o.getDay()];
  // Nächte bis zum Tagestarif; Wochenende/Feiertag oder ≥ 2 Nächte = « lange warten » (Testeure Runde 9).
  const nuits = Math.round((o.getTime() - new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) / 86400000);
  const long = nuits >= 2 || creneau(d) === 'sonntag' || d.getDay() === 6;
  const samedi = d.getDay() === 5 && creneau(d) === 'abends';
  return {
    jour, nuits, long,
    label: l === 'de' ? `Nächster Werktag (${jour})` : `Next working day (${jour})`,
    samedi: samedi ? (l === 'de' ? ' Samstag gilt derselbe Tarif wie jetzt.' : ' Saturday has the same rate as now.') : '',
  };
}
