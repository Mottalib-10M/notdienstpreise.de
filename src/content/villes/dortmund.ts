import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'dortmund',
  group: 'villes',
  order: 9,
  tool: 'prix',
  outil: { defaultVille: 'dortmund' },
  related: ['rohrreinigung-kosten', 'notdienst-wer-zahlt', 'essen', 'pruefliste-notdienst'],
  sources: ['vzRohr', 'trustlocalRohr', 'adacToilette', 'adacRohrMfh'],
  de: {
    slug: 'rohrreinigung-dortmund-preise',
    nav: 'Dortmund',
    card: 'Rohrreinigung in Dortmund: der übliche Preis und der Trick mit den Metern.',
    title: 'Rohrreinigung Dortmund Preise 2026: Abfluss und Toilette',
    description: 'Rohrreinigung in Dortmund 2026: was Waschbecken, Toilette oder Hauptleitung werktags und im Notdienst kosten, und wie Sie eine Abrechnung nach Metern begrenzen.',
    h1: 'Notdienst in Dortmund: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Dortmund', 'autre', 'rohr'),
    resume: (h) => {
      const w = est(h, 'waschbecken', 'autre'), t = est(h, 'toilette', 'autre'), hl = est(h, 'hauptleitung', 'autre'), tn = est(h, 'toilette', 'autre', 'nachts'), hls = est(h, 'hauptleitung', 'autre', 'sonntag');
      return `Für eine verstopfte Leitung in Dortmund rechnen wir mit bundesweiten Preisen, denn Dortmund gehört nicht zu den sieben Städten mit dem höheren Preisniveau laut Regionalem Preisindex. Ein Waschbecken oder eine Dusche frei zu machen kostet werktags tagsüber meist ${h.rng(w.bas, w.haut)}, eine Toilette ${h.rng(t.bas, t.haut)}, nachts ${h.rng(tn.bas, tn.haut)}, die Hauptleitung mit Maschine werktags ${h.rng(hl.bas, hl.haut)}, sonn- und feiertags bis ${h.eur(hls.haut)}. Die Verbraucherzentrale beschreibt eine Masche, die bei Rohrreinigern häufiger vorkommt als bei Schlüsseldiensten: die Abrechnung nach Metern Spirale oder in angefangenen Viertelstunden, ohne dass der Kunde den Meterpreis kennt. Aus einem Einsatz von einer halben Stunde werden so mehrere hundert Euro. Wer vorher einen Höchstbetrag vereinbart, nimmt der Masche die Wirkung. Notieren Sie ihn mit Uhrzeit und Namen.`;
    },
    faqs: (h) => [
      { q: 'Wie begrenze ich eine Abrechnung nach Metern?', a: 'Fragen Sie am Telefon nach dem Preis je Meter und nach einem Höchstbetrag für den ganzen Einsatz, und schreiben Sie beides auf. Vor Ort: „Bitte sagen Sie mir Bescheid, bevor Sie über diesen Betrag gehen.“ Lassen Sie sich die Meter auf der Rechnung ausweisen.' },
      { q: 'Wer zahlt eine verstopfte Hauptleitung in einem Dortmunder Mietshaus?', a: 'Meist der Vermieter, laut ADAC auch dann, wenn die Ursache keinem Mieter zuzuordnen ist. Melden Sie die Verstopfung der Hausverwaltung, bevor Sie selbst eine Firma rufen. Wer die Verstopfung nachweislich verursacht hat, etwa durch Feuchttücher oder Fett, zahlt selbst. Die Kosten können über die Nebenkosten umgelegt werden.' },
      { q: 'Ist eine Hochdruckspülung immer nötig?', a: 'Nein. Viele Verstopfungen in Waschbecken oder Toilette löst eine Spirale. Eine Hochdruckspülung ist eher für die Grund- oder Hauptleitung gedacht. Fragen Sie, warum sie nötig ist, und was sie zusätzlich kostet. Empfiehlt der Monteur sie, lassen Sie sich den Preis in Euro nennen, bevor die Maschine läuft.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Dortmund</h2>
${grilleVille(h, 'Dortmund', 'autre')}
<h2>Die Meter-Falle, Schritt für Schritt</h2>
<p>Am Telefon: „Anfahrt 49 Euro, der Rest nach Aufwand.“ Vor Ort wird die Spirale eingeführt, auf der Rechnung stehen danach 20 Meter zu je 15 Euro, eine Kamerabefahrung und ein Zuschlag. Die ${h.src('vzRohr', 'Verbraucherzentrale')} rät: vor Beginn den Preis je Meter erfragen, einen Höchstbetrag festlegen und die Rechnung erst nach Prüfung bezahlen. Diese Zahlen sind ein erfundenes Beispiel zur Veranschaulichung, keine Messung.</p>
<h2>Vor dem Anruf</h2>
<p>Steht das Wasser nur im Waschbecken, versuchen Sie zuerst Saugglocke oder Siphon. Kommt Wasser in mehreren Abflüssen hoch, liegt das Problem in der gemeinsamen Leitung: dann ist die Hausverwaltung der erste Anruf, siehe ${h.a('notdienst-wer-zahlt', 'wer zahlt')}.</p>`,
  },
  en: {
    slug: 'drain-cleaning-dortmund-prices',
    nav: 'Dortmund',
    card: 'Drain cleaning in Dortmund: the usual price and the per-metre trick.',
    title: 'Drain cleaning Dortmund prices 2026: sink, toilet, drains',
    description: 'What drain cleaning costs in Dortmund in 2026: sink, toilet or main drain, weekday and emergency rates, and how to cap per-metre billing before work starts.',
    h1: 'Emergency trades in Dortmund: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Dortmund', 'autre', 'rohr'),
    resume: (h) => {
      const w = est(h, 'waschbecken', 'autre'), t = est(h, 'toilette', 'autre'), hl = est(h, 'hauptleitung', 'autre'), tn = est(h, 'toilette', 'autre', 'nachts'), hls = est(h, 'hauptleitung', 'autre', 'sonntag');
      return `For a blocked drain in Dortmund we use national prices, because Dortmund is not one of the seven cities with the higher price level according to the regional price index. Clearing a sink or shower usually costs ${h.rng(w.bas, w.haut)} on a weekday daytime, a toilet ${h.rng(t.bas, t.haut)}, at night ${h.rng(tn.bas, tn.haut)}, and the main drain with a machine ${h.rng(hl.bas, hl.haut)} on weekdays, up to ${h.eur(hls.haut)} on Sundays and holidays. The consumer advice centre describes a trick more common among drain cleaners than locksmiths: billing per metre of spiral cable or per quarter hour started, without the customer knowing the per-metre price. A half-hour job thus becomes several hundred euros. Agreeing a maximum amount beforehand takes the sting out of it. Write it down with the time and the name.`;
    },
    faqs: (h) => [
      { q: 'How do I cap per-metre billing?', a: 'On the phone, ask for the price per metre and a maximum for the whole job, and write both down. On site: “Please tell me before you go above this amount.” Ask for the metres to be shown on the invoice.' },
      { q: 'Who pays for a blocked main drain in a Dortmund rental building?', a: 'Usually the landlord, according to the ADAC also when the cause cannot be traced to one tenant. Report the blockage to the building management before calling a firm yourself. Whoever demonstrably caused the blockage, for instance with wet wipes or fat, pays. The cost can be passed on through the service charges.' },
      { q: 'Is high-pressure jetting always necessary?', a: 'No. Many sink or toilet blockages are cleared with a spiral. High-pressure jetting is more for the building or main drain. Ask why it is needed and what it costs extra. If the fitter recommends it, ask for the price in euros before the machine is switched on.' },
    ],
    body: (h) => `<h2>Drain cleaning prices in Dortmund</h2>
${grilleVille(h, 'Dortmund', 'autre')}
<h2>The per-metre trap, step by step</h2>
<p>On the phone: “Call-out 49 euros, the rest by effort.” On site the spiral goes in, and the invoice later shows 20 metres at 15 euros each, a camera inspection and a surcharge. The ${h.src('vzRohr', 'consumer advice centre')} advises: ask the per-metre price before work starts, set a maximum, and pay only after checking the invoice. These figures are an invented illustration, not a measurement.</p>
<h2>Before you call</h2>
<p>If water stands only in the sink, try a plunger or the trap first. If water rises in several drains, the problem is in the shared pipe: then the building management is the first call, see ${h.a('notdienst-wer-zahlt', 'who pays')}.</p>`,
  },
});
