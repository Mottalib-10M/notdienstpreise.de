/** Die 12 Städte, die am Keyword Planner gemessen wurden (« schlüsseldienst + Stadt », 2026-11-22), mit Bundesland,
 *  Ortsvorwahl (Hinweis der Verbraucherzentrale), zuständiger Verbraucherzentrale und Preiszone (IW/BBSR: Top-7-Städte). */
export interface Ville { id: string; nom: string; nomEn: string; land: string; landEn: string; vorwahl: string; vz: string; zone: 'top7' | 'autre' }
export const VILLES: Ville[] = [
  { id: 'berlin', nom: 'Berlin', nomEn: 'Berlin', land: 'Berlin', landEn: 'Berlin', vorwahl: '030', vz: 'Verbraucherzentrale Berlin', zone: 'top7' },
  { id: 'hamburg', nom: 'Hamburg', nomEn: 'Hamburg', land: 'Hamburg', landEn: 'Hamburg', vorwahl: '040', vz: 'Verbraucherzentrale Hamburg', zone: 'top7' },
  { id: 'muenchen', nom: 'München', nomEn: 'Munich', land: 'Bayern', landEn: 'Bavaria', vorwahl: '089', vz: 'Verbraucherzentrale Bayern', zone: 'top7' },
  { id: 'koeln', nom: 'Köln', nomEn: 'Cologne', land: 'Nordrhein-Westfalen', landEn: 'North Rhine-Westphalia', vorwahl: '0221', vz: 'Verbraucherzentrale NRW', zone: 'top7' },
  { id: 'frankfurt', nom: 'Frankfurt am Main', nomEn: 'Frankfurt', land: 'Hessen', landEn: 'Hesse', vorwahl: '069', vz: 'Verbraucherzentrale Hessen', zone: 'top7' },
  { id: 'stuttgart', nom: 'Stuttgart', nomEn: 'Stuttgart', land: 'Baden-Württemberg', landEn: 'Baden-Württemberg', vorwahl: '0711', vz: 'Verbraucherzentrale Baden-Württemberg', zone: 'top7' },
  { id: 'duesseldorf', nom: 'Düsseldorf', nomEn: 'Düsseldorf', land: 'Nordrhein-Westfalen', landEn: 'North Rhine-Westphalia', vorwahl: '0211', vz: 'Verbraucherzentrale NRW', zone: 'top7' },
  { id: 'leipzig', nom: 'Leipzig', nomEn: 'Leipzig', land: 'Sachsen', landEn: 'Saxony', vorwahl: '0341', vz: 'Verbraucherzentrale Sachsen', zone: 'autre' },
  { id: 'dortmund', nom: 'Dortmund', nomEn: 'Dortmund', land: 'Nordrhein-Westfalen', landEn: 'North Rhine-Westphalia', vorwahl: '0231', vz: 'Verbraucherzentrale NRW', zone: 'autre' },
  { id: 'essen', nom: 'Essen', nomEn: 'Essen', land: 'Nordrhein-Westfalen', landEn: 'North Rhine-Westphalia', vorwahl: '0201', vz: 'Verbraucherzentrale NRW', zone: 'autre' },
  { id: 'bremen', nom: 'Bremen', nomEn: 'Bremen', land: 'Bremen', landEn: 'Bremen', vorwahl: '0421', vz: 'Verbraucherzentrale Bremen', zone: 'autre' },
  { id: 'dresden', nom: 'Dresden', nomEn: 'Dresden', land: 'Sachsen', landEn: 'Saxony', vorwahl: '0351', vz: 'Verbraucherzentrale Sachsen', zone: 'autre' },
];
export const villeById = (id: string) => VILLES.find((v) => v.id === id);
export const nomVille = (v: Ville, l: string) => (l === 'en' ? v.nomEn : v.nom);
