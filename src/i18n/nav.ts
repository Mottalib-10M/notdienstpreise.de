import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Preis berechnen', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Work out the price', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
const GROUP_LABEL: Record<Locale, Record<Group, string>> = {
  de: { notdienst: 'Notdienst-Preise', rechte: 'Abzocke und Rechte', villes: 'Nach Stadt' },
  en: { notdienst: 'Emergency prices', rechte: 'Scams and rights', villes: 'By city' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const STADT_FEHLT: Record<Locale, string> = { de: 'Ihre Stadt fehlt? Gleiche Preise wie im übrigen Deutschland: Problem oben antippen.', en: 'Your town is missing? Same prices as the rest of Germany: tap your problem at the top.' };
// Testeure Runde 6: Kassel, Nürnberg… fehlen in « Nach Stadt »; ein Link zum Rechner sagt, dass sie mitgemeint sind.
const villesPlus = (lang: Locale) => [...inGroup('villes', lang), { href: route('home', lang), label: STADT_FEHLT[lang] }];
export const navCategories = (lang: Locale): NavCategory[] => GROUPS.map((g) => ({ label: GROUP_LABEL[lang][g], links: g === 'villes' ? villesPlus(lang) : inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
