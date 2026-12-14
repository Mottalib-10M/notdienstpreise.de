import { defineGuide, type Helpers } from '../../lib/guide-types';
import type { InterventionId, Horaire } from '../../lib/engine/prix';
import { cellule, grilleVille } from '../../lib/ville';
import { PROBLEME } from '../../components/ps/PrixTool';

const ex = (h: Helpers) => ({ t: h.M.estimer('tuer_zugefallen'), a: h.M.estimer('tuer_zugefallen', 'abends'), n: h.M.estimer('tuer_zugefallen', 'nachts'), zt: h.M.estimer('zylinder'), zn: h.M.estimer('zylinder', 'nachts') });
const grille = (h: Helpers) => grilleVille(h, h.lang === 'de' ? 'Übriges Deutschland' : 'Outside the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf)', 'autre');

export default defineGuide({
  id: 'notdienst-nachts-sonntag',
  group: 'notdienst',
  order: 4,
  tool: 'prix',
  outil: { defaultHoraire: 'nachts' },
  related: ['schluesseldienst-kosten', 'klempner-notdienst-kosten', 'stuttgart', 'pruefliste-notdienst'],
  sources: ['adacSchluessel', 'vzRohr', 'trustlocalRohr', 'vzhh'],
  de: {
    slug: 'notdienst-zuschlag-nachts-sonntag',
    nav: 'Zuschlag nachts und sonntags',
    card: 'Wie viel Zuschlag abends, nachts, sonn- und feiertags erlaubt ist, und worauf.',
    title: 'Notdienst Zuschlag 2026: nachts, sonntags und an Feiertagen',
    description: 'Wie hoch darf der Zuschlag im Notdienst sein? Nachts, sonn- und feiertags 50 bis 100 Prozent, nur auf Arbeit und Anfahrt. Preise je Problem und Uhrzeit 2026.',
    h1: 'Zuschlag im Notdienst: wie viel nachts und sonntags erlaubt ist',
    intro: (h) => { const e = ex(h); return `Mit Notdienst-Zuschlag kostet eine zugefallene Tür nachts, sonn- oder feiertags meist ${h.rng(e.n.bas, e.n.haut)}. Über ${h.eur(e.n.alerte)} lehnen Sie zu dieser Zeit ab.`; },
    resume: (h) => {
      const e = ex(h);
      return `Ein Zuschlag außerhalb der normalen Arbeitszeit ist zulässig, aber nicht beliebig. Der ADAC nennt nachts und an Feiertagen 50 bis 100 Prozent auf den regulären Satz als branchenüblich; die Verbraucherzentrale hält 50 Prozent für einen Einsatz um 23 Uhr für vertretbar und bis 100 Prozent an Sonn- und Feiertagen für noch zulässig. Für eine zugefallene Tür heißt das: werktags tagsüber ${h.rng(e.t.bas, e.t.haut)}, abends oder samstags ${h.rng(e.a.bas, e.a.haut)}, nachts, sonn- und feiertags ${h.rng(e.n.bas, e.n.haut)}. Der Zuschlag gilt nur für Lohn und Anfahrt. Ein neuer Schließzylinder kostet nachts nicht mehr als tagsüber; deshalb steigt der Zylindertausch nur von ${h.rng(e.zt.bas, e.zt.haut)} auf ${h.rng(e.zn.bas, e.zn.haut)}. Wer kann, wartet bis 8 Uhr am nächsten Werktag.`;
    },
    faqs: (h) => [
      { q: 'Ab wie viel Uhr gilt der Nachtzuschlag?', a: 'Eine gesetzliche Uhrzeit gibt es nicht; jeder Betrieb legt sie fest. Üblich sind Zuschläge ab 18 oder 20 Uhr und höhere ab 22 Uhr. Wir rechnen abends von 18 bis 22 Uhr mit 50 Prozent und von 22 bis 8 Uhr mit 50 bis 100 Prozent. Fragen Sie am Telefon nach dem Betrag in Euro.' },
      { q: 'Zählt der Samstag als Wochenende?', a: 'Viele Betriebe berechnen samstags einen Zuschlag, aber meist einen niedrigeren als sonntags. Wir setzen den Samstag tagsüber wie den Abend an: plus 50 Prozent. Sonntag und die bundesweiten Feiertage rechnen wir wie die Nacht. Fragen Sie am Telefon, ob ein Samstagszuschlag anfällt und wie hoch er in Euro ist.' },
      { q: 'Gilt der Zuschlag an Landesfeiertagen?', a: 'Ja, wenn in Ihrem Bundesland Feiertag ist, etwa Fronleichnam oder Reformationstag. Unser Rechner erkennt nur die neun bundesweiten Feiertage; wählen Sie an einem Landesfeiertag „Sonntag oder Feiertag“ selbst über „Uhrzeit ändern“. Der Betrieb sollte den Feiertagszuschlag am Telefon nennen; fragen Sie nach dem Gesamtpreis in Euro.' },
    ],
    body: (h) => `<h2>Alle Preise nach Uhrzeit</h2>
${grille(h)}
<p>Abends und samstags rechnen wir beide Grenzen plus 50 Prozent. Nachts, sonn- und feiertags die untere Grenze plus 50, die obere plus 100 Prozent, so wie die Quellen die Spanne der Zuschläge angeben.</p>
<h2>Worauf der Zuschlag fallen darf</h2>
<p>Der Zuschlag bezahlt die Arbeit zu unüblicher Zeit: den Lohn der Fachkraft und die Anfahrt. Material, Fahrzeug und Maschinen kosten um 3 Uhr nachts genauso viel wie um 10 Uhr. Eine Rechnung, die am Ende „Notdienstzuschlag 100 %“ auf die Gesamtsumme legt, berechnet den Zuschlag auch auf den Zylinder oder das Ersatzteil. Bitten Sie dann um eine Aufstellung mit Einzelposten.</p>
<h2>Der doppelte Zuschlag</h2>
<p>Häufig steht auf der Rechnung ein höherer Stundensatz für die Nacht und zusätzlich ein Notdienstzuschlag. Das ist zweimal derselbe Aufschlag. Fragen Sie am Telefon: „Ist der Zuschlag in diesem Preis schon drin?“ und lassen Sie sich die Antwort auf der Rechnung bestätigen.</p>
<h2>Warten lohnt sich oft</h2>
<p>Wer bei Nachbarn oder Familie übernachten kann oder das Wasser abgedreht hat, spart mit einem Termin ab 8 Uhr am nächsten Werktag häufig die Hälfte des Preises. Bei Kindern oder Tieren in der Wohnung, laufendem Wasser oder Kälte rufen Sie sofort an, aber mit dem Gesamtpreis für jetzt.</p>`,
  },
  en: {
    slug: 'night-sunday-surcharge-germany',
    nav: 'Night and Sunday surcharge',
    card: 'How much surcharge is allowed in the evening, at night, on Sundays and holidays.',
    title: 'Night and Sunday surcharge Germany 2026: emergency trades',
    description: 'How high can the emergency surcharge be in Germany? Nights, Sundays and holidays 50 to 100 percent, only on labour and call-out. Prices by problem and hour.',
    h1: 'Emergency surcharges in Germany: what is allowed at night and on Sundays',
    intro: (h) => { const e = ex(h); return `Night or Sunday surcharge included, a door pulled shut usually costs ${h.rng(e.n.bas, e.n.haut)}. Above ${h.eur(e.n.alerte)} at that time, refuse.`; },
    resume: (h) => {
      const e = ex(h);
      return `A surcharge outside normal working hours is allowed, but not without limit. The ADAC describes 50 to 100 percent on the regular rate at night and on public holidays as common in the trade; the consumer advice centre considers 50 percent reasonable for an 11 pm call-out and up to 100 percent on Sundays and holidays still acceptable. For a door pulled shut that means: weekday daytime ${h.rng(e.t.bas, e.t.haut)}, evening or Saturday ${h.rng(e.a.bas, e.a.haut)}, night, Sunday and holiday ${h.rng(e.n.bas, e.n.haut)}. The surcharge applies only to wages and call-out. A new lock cylinder costs no more at night than by day, which is why replacing one only rises from ${h.rng(e.zt.bas, e.zt.haut)} to ${h.rng(e.zn.bas, e.zn.haut)}. If you can, wait until 8 am on the next working day.`;
    },
    faqs: (h) => [
      { q: 'From what time does the night surcharge apply?', a: 'There is no legal time; each firm sets its own. Surcharges from 6 or 8 pm and higher ones from 10 pm are common. We use 50 percent from 6 to 10 pm and 50 to 100 percent from 10 pm to 8 am. Ask for the amount in euros on the phone.' },
      { q: 'Does Saturday count as the weekend?', a: 'Many firms charge a surcharge on Saturdays, but usually a lower one than on Sundays. We treat Saturday daytime like the evening: plus 50 percent. Sundays and the nationwide public holidays are treated like the night. Ask on the phone whether a Saturday surcharge applies and how much it is in euros.' },
      { q: 'Does the surcharge apply on regional holidays?', a: 'Yes, if it is a public holiday in your federal state, such as Corpus Christi or Reformation Day. Our calculator only detects the nine nationwide holidays; on a regional holiday choose “Sunday or public holiday” yourself via “change time”. The firm should mention the holiday surcharge on the phone; ask for the total in euros.' },
    ],
    body: (h) => `<h2>Night and Sunday surcharge in Germany: every price</h2>
${grille(h)}
<p>In the evening and on Saturdays we add 50 percent to both ends. At night, on Sundays and holidays we add 50 percent to the low end and 100 percent to the high end, matching the range of surcharges the sources give.</p>
<h2>What the surcharge may apply to</h2>
<p>The surcharge pays for work at unusual hours: the tradesperson’s wages and the call-out. Parts, vehicle and machines cost the same at 3 am as at 10 am. A bill that adds “emergency surcharge 100%” to the grand total is charging the surcharge on the cylinder or spare part too. Ask for an itemised invoice.</p>
<h2>The double surcharge</h2>
<p>A bill often shows a higher night hourly rate and an emergency surcharge on top. That is the same uplift twice. Ask on the phone: “Is the surcharge already included in this price?” and have the answer confirmed on the invoice.</p>
<h2>Waiting often pays</h2>
<p>If you can stay with neighbours or family, or have turned off the water, an appointment from 8 am on the next working day often saves half the price. With children or pets inside, running water or cold, call straight away, but get the total price for now.</p>`,
  },
});
