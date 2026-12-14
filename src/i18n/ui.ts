import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Preise erhoben', lastUpdated: 'Preise geprüft am', footerValidated: 'Quellen: Preisangaben von ADAC, Verbraucherzentralen und Preisportalen, Regionaler Preisindex von IW und BBSR, Gesetzestexte auf gesetze-im-internet.de, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Keine Behörde und kein Handwerksbetrieb: wir vermitteln keinen Einsatz, geben keine Kontaktdaten weiter und erhalten keine Provision. Die Preise sind Schätzungen aus veröffentlichten Preisen: Handwerkerpreise sind frei, verbindlich ist nur der Preis, den der Betrieb Ihnen vor dem Einsatz nennt.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Prices collected', lastUpdated: 'prices checked on', footerValidated: 'Sources: prices published by ADAC, German consumer advice centres and price portals, the IW/BBSR regional price index, statutes on gesetze-im-internet.de, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a public authority and not a trade firm: we arrange no call-out, pass on no contact details and take no commission. Prices are estimates drawn from published prices and not legal advice: trade prices are free in Germany, and only the price the firm states before the job binds it.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
