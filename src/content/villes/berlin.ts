import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'berlin',
  group: 'villes',
  order: 1,
  tool: 'prix',
  outil: { defaultVille: 'berlin' },
  related: ['schluesseldienst-kosten', 'notdienst-abzocke', 'notdienst-nachts-sonntag', 'hamburg'],
  sources: ['adacSchluessel', 'vzSchluessel', 'iwRpi', 'trustlocalRohr'],
  de: {
    slug: 'schluesseldienst-berlin-preise',
    nav: 'Berlin',
    card: 'Preise mit Großstadt-Aufschlag, und der Trick mit der 030-Nummer.',
    title: 'Schlüsseldienst Berlin Preise 2026: fair zahlen, nachts',
    description: 'Was kostet der Schlüsseldienst in Berlin 2026? Türöffnung, Rohrreinigung, Klempner tags und nachts, mit Großstadt-Aufschlag, Warnschwelle und 030-Nummer.',
    h1: 'Notdienst in Berlin: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Berlin', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), w = est(h, 'toilette', 'top7');
      return `Berlin gehört zu den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf), für die der Regionale Preisindex ein Preisniveau rund 11 Prozent über dem Bundesdurchschnitt misst. Wir rechnen diesen Aufschlag auf die bundesweit veröffentlichten Preise: eine zugefallene Tür kostet in Berlin werktags tagsüber meist ${h.rng(t.bas, t.haut)}, nachts, sonn- und feiertags ${h.rng(n.bas, n.haut)}, eine verstopfte Toilette tagsüber ${h.rng(w.bas, w.haut)}. Eine eigene Messung der Handwerkerpreise in Berlin gibt es nicht, deshalb ist das eine Schätzung. Typisch für die Hauptstadt ist die Suche nach „Schlüsseldienst Berlin“ mit Dutzenden Anzeigen und 030-Nummern. Die Verbraucherzentrale warnt: eine Ortsvorwahl beweist nicht, dass die Firma in Berlin sitzt. Hinter vielen Nummern steht ein Callcenter, das einen Monteur von weit her schickt und die Anfahrt teuer berechnet.`;
    },
    faqs: (h) => [
      { q: 'Woran erkenne ich in Berlin eine echte Firma aus meinem Bezirk?', a: 'An einer Adresse mit Straße und Hausnummer im Impressum der Website, die Sie auf einer Karte finden, und an einem Firmennamen, den die Person am Telefon nennt. Eine 030-Nummer allein sagt nichts: sie kann zu einem Callcenter in einer anderen Stadt weiterleiten.' },
      { q: 'Ist der 8. März in Berlin ein Feiertag für den Notdienst?', a: 'Ja, der Internationale Frauentag ist in Berlin gesetzlicher Feiertag, also gelten Feiertagszuschläge. Unser Rechner kennt nur die bundesweiten Feiertage: wählen Sie am 8. März „Sonntag oder Feiertag“ über „Uhrzeit ändern“. Fragen Sie vor der Anfahrt nach dem Gesamtpreis in Euro, mit Feiertagszuschlag.' },
      { q: 'Warum sind die Berliner Preise höher als im Umland?', a: 'Weil das allgemeine Preisniveau in den großen Städten laut Regionalem Preisindex rund 11 Prozent höher liegt, vor allem wegen der Mieten. Wir übertragen das, als Schätzung, auf Handwerkerpreise. Ein Betrieb aus Brandenburg kann günstiger sein, berechnet aber oft eine längere Anfahrt.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Berlin</h2>
${grilleVille(h, 'Berlin', 'top7')}
<h2>Die 030-Nummer und das Callcenter</h2>
<p>Wer nachts „Schlüsseldienst Berlin“ sucht, sieht zuerst Anzeigen. Viele führen zu Vermittlern, die Aufträge bundesweit an Subunternehmer verteilen. Die ${h.src('vzSchluessel', 'Verbraucherzentrale')} rät, auf eine echte Anschrift zu achten und am Telefon nach dem Firmennamen zu fragen. Fragen Sie auch: „Aus welchem Bezirk kommen Sie?“ Wer aus Spandau nach Köpenick fährt, berechnet eine lange Anfahrt.</p>
<h2>Was in Berlin anders ist</h2>
<p>Viele Altbauten haben Wohnungstüren mit einfachen Einsteckschlössern, die zugefallen schnell zu öffnen sind; Neubauten haben öfter Sicherheitsbeschläge, die mehr Aufwand machen. Fragen Sie den Monteur vorher, welcher Fall bei Ihnen vorliegt. Zudem ist der 8. März in Berlin Feiertag, was den Zuschlag erhöht.</p>
<p>Hilfe nach einer überhöhten Rechnung gibt die Verbraucherzentrale Berlin. Was Sie dort mitbringen und wie Sie Geld zurückfordern, steht unter ${h.a('notdienst-abzocke', 'Abzocke: was tun')}.</p>`,
  },
  en: {
    slug: 'locksmith-berlin-prices',
    nav: 'Berlin',
    card: 'Prices with the big-city uplift, and the trick with the 030 number.',
    title: 'Locksmith Berlin prices 2026: what is fair, day and night',
    description: 'Locksmith costs in Berlin in 2026: door opening, drain cleaning and plumber by day and night, with the big-city uplift, an alert threshold and the 030 trick.',
    h1: 'Emergency trades in Berlin: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Berlin', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), w = est(h, 'toilette', 'top7');
      return `Berlin is one of the seven largest German cities for which the regional price index finds a price level about 11 percent above the national average. We add that uplift to the nationally published prices: a door that slammed shut costs ${h.rng(t.bas, t.haut)} in Berlin on a weekday daytime, ${h.rng(n.bas, n.haut)} at night, on Sundays and holidays, and a blocked toilet ${h.rng(w.bas, w.haut)} by day. There is no separate measurement of trade prices in Berlin, so this is an estimate. Typical of the capital is a search for “locksmith Berlin” returning dozens of ads and 030 numbers. The consumer advice centre warns that a local area code does not prove the firm is based in Berlin. Many numbers lead to a call centre that sends a fitter from far away and charges a high call-out fee.`;
    },
    faqs: (h) => [
      { q: 'How do I recognise a genuine local firm in Berlin?', a: 'By a full street address in the website’s legal notice (Impressum) that you can find on a map, and by a firm name the person states on the phone. A 030 number alone means nothing: it can forward to a call centre in another city.' },
      { q: 'Is 8 March a public holiday in Berlin?', a: 'Yes, International Women’s Day is a public holiday in Berlin, so holiday surcharges apply. Our calculator only knows the nationwide holidays: on 8 March choose “Sunday or public holiday” via “change time”. Ask the firm for the total in euros including the holiday surcharge before it sets off.' },
      { q: 'Why are Berlin prices higher than in the surrounding area?', a: 'Because, according to the regional price index, the general price level in large cities is about 11 percent higher, mainly due to rents. We apply that to trade prices. A firm from Brandenburg may be cheaper but often charges a longer call-out.' },
    ],
    body: (h) => `<h2>Emergency prices in Berlin</h2>
${grilleVille(h, 'Berlin', 'top7')}
<h2>The 030 number and the call centre</h2>
<p>Search for a locksmith in Berlin at night and ads come first. Many lead to brokers who hand jobs to subcontractors across the country. The ${h.src('vzSchluessel', 'consumer advice centre')} advises checking for a real address and asking for the firm’s name on the phone. Ask too: “Which district are you coming from?” A trip from Spandau to Köpenick means a long call-out.</p>
<h2>What is different in Berlin</h2>
<p>Many old buildings have flat doors with simple mortise locks that open quickly when only pulled shut; new builds more often have security fittings that take more work. Ask the fitter beforehand which case applies. And 8 March is a holiday in Berlin, which raises the surcharge.</p>
<p>Help after an excessive bill comes from the Verbraucherzentrale Berlin. What to bring and how to claim money back is under ${h.a('notdienst-abzocke', 'scams: what to do')}.</p>`,
  },
});
