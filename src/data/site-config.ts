/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://notdienstpreise.de";
export const SITE_NAMES: Record<string, string> = {"de": "Notdienstpreise", "en": "Notdienstpreise"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-23';
export const LAST_UPDATED = '2026-11-23';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber eines unabhängigen Preisrechners für Handwerker-Notdienste: Schlüsseldienst, Rohrreinigung und Klempner, nach Uhrzeit und Stadt", "en": "Publisher of an independent price estimator for emergency trades in Germany: locksmith, drain cleaning and plumber, by time of day and city"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners sammelt die veröffentlichten Preise von ADAC und Verbraucherzentralen für jeden Notdienst-Einsatz, datiert und zitiert sie, wendet das regionale Preisniveau aus dem Regionalen Preisindex von IW und BBSR an und prüft Rechnungen an den Regeln, die Verbraucherzentralen und Gerichte nennen. Wir vermitteln keinen Handwerker und geben keine Kontaktdaten weiter.", "en": "Radif Partners collects the prices published by ADAC and the consumer advice centres for each emergency call-out, dates and cites them, applies the regional price level from the IW/BBSR regional price index, and checks bills against the rules set out by consumer centres and the courts. We broker no tradesperson and pass on no contact details."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Kosten einer Türöffnung durch den Schlüsseldienst", "Kosten einer Rohrreinigung und eines Klempner-Notdienstes", "Zuschläge für abends, nachts, Sonn- und Feiertage", "Wucher bei Handwerker-Notdiensten (§ 291 StGB, § 138 BGB)", "Preisangabenverordnung", "Kostenübernahme durch Vermieter, Hausrat- und Schutzbrief"], "en": ["Cost of a locksmith door opening in Germany", "Cost of drain cleaning and an emergency plumber in Germany", "Evening, night, Sunday and public-holiday surcharges", "Usury in emergency trades (s. 291 StGB, s. 138 BGB)", "German Price Indication Ordinance", "Cover by the landlord, contents insurance and home assistance"]};
export const CONTACT_EMAIL = "kontakt@notdienstpreise.de";
export const THEME_COLOR = '#0E6B5C';
export const LOGO_SYMBOL = 'N';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-ZKYHCTJHBF';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zt4aoh8did';
export const INDEXNOW_KEY = 'a75c1b701ee199633d8177e8ed522107';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
