import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'koeln',
  group: 'villes',
  order: 4,
  tool: 'prix',
  outil: { defaultVille: 'koeln' },
  related: ['pruefliste-notdienst', 'notdienst-abzocke', 'duesseldorf', 'rohrreinigung-kosten'],
  sources: ['vzhh', 'adacSchluessel', 'iwRpi', 'trustlocalRohr'],
  de: {
    slug: 'schluesseldienst-koeln-preise',
    nav: 'Köln',
    card: 'Preise in Köln, und was das Gericht in Bergisch Gladbach zum Wucher sagte.',
    title: 'Schlüsseldienst Köln Preise 2026: Türöffnung und Rohr',
    description: 'Schlüsseldienst in Köln 2026: Türöffnung, Rohrreinigung und Klempner tags und nachts, Feiertage im Land, und ein Urteil aus Bergisch Gladbach zum Wucher.',
    h1: 'Notdienst in Köln: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Köln', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), w = est(h, 'waschbecken', 'top7'), wn = est(h, 'waschbecken', 'top7', 'nachts');
      return `Köln zählt zu den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf), in denen das Preisniveau laut Regionalem Preisindex rund 11 Prozent über dem Bundesdurchschnitt liegt; wir rechnen diesen Aufschlag ein. Eine zugefallene Tür kostet in Köln werktags tagsüber meist ${h.rng(t.bas, t.haut)}. Ein verstopftes Waschbecken oder eine verstopfte Dusche kostet ${h.rng(w.bas, w.haut)} tagsüber und ${h.rng(wn.bas, wn.haut)} nachts, sonn- und feiertags. In der Nachbarschaft, beim Amtsgericht Bergisch Gladbach, ist 2013 ein Urteil gefallen, das die Verbraucherzentrale Hamburg in ihrer Sammlung führt: ein Schlüsseldienst-Vertrag mit Kosten fast 200 Prozent über dem Durchschnittspreis war nichtig. Für Köln heißt das: wer den Preis vorher kennt und vergleicht, hat im Streitfall die besseren Karten. Nordrhein-Westfalen hat mit Fronleichnam und Allerheiligen zwei zusätzliche Feiertage.`;
    },
    faqs: (h) => [
      { q: 'Was hat das Amtsgericht Bergisch Gladbach entschieden?', a: 'Im Urteil vom 16. Dezember 2013 (68 C 404/13) war ein Schlüsseldienst-Vertrag mit Kosten fast 200 Prozent über dem Durchschnittspreis nichtig. Geschuldet war damit nicht der verlangte Preis. Die Verbraucherzentrale Hamburg führt das Urteil in ihrer Sammlung. Es zeigt, dass Gerichte mit dem Durchschnittspreis vergleichen, nicht mit einer festen Grenze.' },
      { q: 'Ist Rosenmontag in Köln ein Feiertag für den Notdienst?', a: 'Rosenmontag ist kein gesetzlicher Feiertag. Viele Betriebe arbeiten nicht, ein Feiertagszuschlag ist rechtlich aber nicht vorgesehen; fragen Sie nach dem Preis in Euro. Gesetzliche Feiertage in Nordrhein-Westfalen sind zusätzlich Fronleichnam und Allerheiligen. Verlangt ein Betrieb trotzdem einen Feiertagszuschlag, lassen Sie ihn in Euro nennen und vergleichen Sie mit dem Abendpreis im Rechner.' },
      { q: 'Lohnt sich eine Firma aus dem Umland statt aus Köln?', a: 'Nur, wenn die Anfahrt im Gesamtpreis enthalten ist. Der ADAC nennt 30 bis 80 Euro Anfahrt als üblich. Eine Firma aus Leverkusen oder Bergisch Gladbach kann günstiger sein, wenn sie keinen Großstadtpreis verlangt. Fragen Sie, wo der Betrieb sitzt und ob die Anfahrt pauschal oder nach Kilometern berechnet wird.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Köln</h2>
${grilleVille(h, 'Köln', 'top7')}
<h2>Fast 200 Prozent über dem Durchschnitt</h2>
<p>Das Urteil aus Bergisch Gladbach zeigt, wie Gerichte vorgehen: sie fragen nicht nach einer festen Euro-Grenze, sondern vergleichen mit dem Durchschnittspreis. Fast das Dreifache war zu viel. Die ${h.src('vzhh', 'Verbraucherzentrale Hamburg')} listet das Urteil neben anderen. Unser Rechner zeigt für Ihren Fall den Durchschnitt und die Schwelle, über der kein veröffentlichter Preis mehr liegt.</p>
<h2>Abfluss in Kölner Altbauten</h2>
<p>In Gründerzeit-Häusern hängen oft mehrere Wohnungen an einem Fallrohr. Drückt Wasser in Ihrer Dusche hoch, obwohl Sie nichts benutzt haben, liegt die Verstopfung meist tiefer: das ist Sache des Vermieters, siehe ${h.a('notdienst-wer-zahlt', 'wer zahlt')}. Rufen Sie zuerst die Hausverwaltung an.</p>`,
  },
  en: {
    slug: 'locksmith-cologne-prices',
    nav: 'Cologne',
    card: 'Prices in Cologne, and what the Bergisch Gladbach court said about usury.',
    title: 'Locksmith Cologne prices 2026: door opening and drains',
    description: 'Locksmith costs in Cologne in 2026: door opening, drain cleaning and plumber by day and night, regional holidays, and a Bergisch Gladbach ruling on usury.',
    h1: 'Emergency trades in Cologne: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Cologne', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), w = est(h, 'waschbecken', 'top7'), wn = est(h, 'waschbecken', 'top7', 'nachts');
      return `Cologne is one of the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf) where, according to the regional price index, the price level is about 11 percent above the national average; we include that uplift. A door that slammed shut costs ${h.rng(t.bas, t.haut)} in Cologne on a weekday daytime. A blocked sink or shower costs ${h.rng(w.bas, w.haut)} by day and ${h.rng(wn.bas, wn.haut)} at night, on Sundays and holidays. Nearby, at the Bergisch Gladbach district court, a 2013 ruling listed by the Hamburg consumer advice centre found a locksmith contract void whose costs were almost 200 percent above the average price. For Cologne this means: knowing and comparing the price beforehand puts you in a stronger position in a dispute. North Rhine-Westphalia has two extra public holidays, Corpus Christi and All Saints’ Day.`;
    },
    faqs: (h) => [
      { q: 'What did the Bergisch Gladbach district court decide?', a: 'In its ruling of 16 December 2013 (68 C 404/13), a locksmith contract with costs almost 200 percent above the average price was void. The price demanded was therefore not owed. The Hamburg consumer advice centre lists the ruling. It shows that courts compare with the average price, not a fixed limit.' },
      { q: 'Is Carnival Monday a public holiday in Cologne?', a: 'Rosenmontag is not a statutory holiday. Many firms close, but a holiday surcharge has no legal basis; ask for the price in euros. Statutory extra holidays in North Rhine-Westphalia are Corpus Christi and All Saints’ Day. If a firm still asks for a holiday surcharge, ask for it in euros and compare with the evening price in our calculator.' },
      { q: 'Is a firm from outside Cologne cheaper?', a: 'Only if the call-out is included in the total. The ADAC gives 30 to 80 euros as a usual call-out. A firm from Leverkusen or Bergisch Gladbach can be cheaper if it does not charge a big-city price. Ask where the firm is based and whether the call-out is a flat fee or charged per kilometre.' },
    ],
    body: (h) => `<h2>Emergency prices in Cologne</h2>
${grilleVille(h, 'Cologne', 'top7')}
<h2>Almost 200 percent above average</h2>
<p>The Bergisch Gladbach ruling shows how courts work: they do not apply a fixed euro limit but compare with the average price. Almost three times was too much. The ${h.src('vzhh', 'Hamburg consumer advice centre')} lists the ruling with others. Our calculator shows the average for your case and the threshold above which no published price lies.</p>
<h2>Drains in Cologne’s old buildings</h2>
<p>In turn-of-the-century houses several flats often share one downpipe. If water rises in your shower although you used nothing, the blockage is usually further down: that is the landlord’s matter, see ${h.a('notdienst-wer-zahlt', 'who pays')}. Call the building management first.</p>`,
  },
});
