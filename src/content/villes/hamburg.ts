import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'hamburg',
  group: 'villes',
  order: 2,
  tool: 'prix',
  outil: { defaultVille: 'hamburg' },
  related: ['notdienst-abzocke', 'schluesseldienst-kosten', 'berlin', 'bremen'],
  sources: ['vzhh', 'adacSchluessel', 'iwRpi', 'bgb138'],
  de: {
    slug: 'schluesseldienst-hamburg-preise',
    nav: 'Hamburg',
    card: 'Was die Verbraucherzentrale Hamburg für angemessen hält, und das Altonaer Urteil.',
    title: 'Schlüsseldienst Hamburg Preise 2026: was angemessen ist',
    description: 'Schlüsseldienst in Hamburg 2026: was eine Türöffnung tags und nachts kosten darf, was die Verbraucherzentrale Hamburg sagt, und das Urteil aus Altona.',
    h1: 'Notdienst in Hamburg: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Hamburg', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), R = h.P.references;
      return `Die Verbraucherzentrale Hamburg hat für Hamburg eine klare Orientierung veröffentlicht: für eine einfache Türöffnung hält sie tagsüber rund ${h.eur(R.vzhh_tag)} und nachts oder am Wochenende rund ${h.eur(R.vzhh_nacht)} für angemessen. Unser Rechner liegt mit ${h.rng(t.bas, t.haut)} werktags tagsüber und ${h.rng(n.bas, n.haut)} nachts darüber, weil er die bundesweiten Spannen von ADAC und Verbraucherzentrale mit dem Großstadt-Aufschlag von 11 Prozent nach dem Regionalen Preisindex verbindet. Beides zusammen ergibt ein klares Bild: unter ${h.eur(R.vzhh_tag)} tagsüber ist ein Glücksfall, über ${h.eur(t.alerte)} ein Grund abzulehnen. Das Amtsgericht Hamburg-Altona hat 2010 einen Fall entschieden, in dem 520 Euro verlangt wurden, während ein Gutachten 200 Euro für angemessen hielt: Wucher. Die Verbraucherzentrale Hamburg berät Betroffene und sammelt solche Urteile.`;
    },
    faqs: (h) => [
      { q: 'Was hält die Verbraucherzentrale Hamburg für angemessen?', a: `Rund ${h.eur(h.P.references.vzhh_tag)} tagsüber und rund ${h.eur(h.P.references.vzhh_nacht)} nachts oder am Wochenende für eine einfache Türöffnung, mit Anfahrt. Sie sammelt außerdem Urteile zu Schlüsseldiensten und berät Betroffene. Unser Rechner liegt etwas darüber, weil er bundesweite Spannen mit dem Großstadt-Aufschlag verbindet.` },
      { q: 'Ist der Reformationstag in Hamburg ein Feiertag?', a: 'Ja, seit 2018 ist der 31. Oktober in Hamburg gesetzlicher Feiertag. Schlüsseldienste dürfen dann Feiertagszuschläge berechnen. Der Rechner erkennt nur bundesweite Feiertage: wählen Sie „Sonntag oder Feiertag“ selbst. Fragen Sie nach dem Gesamtpreis in Euro mit diesem Zuschlag und vergleichen Sie mit dem Sonntagspreis im Rechner.' },
      { q: 'Was hat das Amtsgericht Altona entschieden?', a: 'Im Urteil vom 28. Juni 2010 (316 C 340/09) wurden für eine Türöffnung 520 Euro verlangt; ein Gutachten hielt 200 Euro für angemessen. Das Gericht wertete den Preis als Wucher. Die Verbraucherzentrale Hamburg führt das Urteil in ihrer Sammlung; es zeigt, dass Gerichte mit einem Gutachten über den üblichen Preis arbeiten.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Hamburg</h2>
${grilleVille(h, 'Hamburg', 'top7')}
<h2>Zwei Maßstäbe, ein Ergebnis</h2>
<p>Die Zahlen der ${h.src('vzhh', 'Verbraucherzentrale Hamburg')} sind ein Richtwert für einen ehrlichen Preis bei einer einfachen Öffnung; unsere Spanne enthält auch schwierige Fälle und zeigt, was veröffentlichte Preise mit Großstadt-Aufschlag ergeben. Der Unterschied ist gewollt: wir wollen nicht, dass ein seriöser Betrieb abgelehnt wird, nur weil er 20 Euro über dem Richtwert liegt. Wer aber das Doppelte verlangt, liegt in beiden Maßstäben weit draußen.</p>
<h2>Das Altonaer Urteil</h2>
<p>520 Euro statt 200 Euro: das ist das Zweieinhalbfache. Das Gericht sah darin ein auffälliges Missverhältnis und die Ausnutzung einer Zwangslage, die Voraussetzungen von ${h.src('bgb138', '§ 138 Bürgerliches Gesetzbuch')}. Wer in Hamburg Ähnliches erlebt, kann sich an die Verbraucherzentrale Hamburg wenden. Den Weg Schritt für Schritt zeigt ${h.a('notdienst-abzocke', 'Abzocke: was tun')}.</p>`,
  },
  en: {
    slug: 'locksmith-hamburg-prices',
    nav: 'Hamburg',
    card: 'What the Hamburg consumer centre deems reasonable, and the Altona ruling.',
    title: 'Locksmith Hamburg prices 2026: what counts as reasonable',
    description: 'Locksmith in Hamburg in 2026: what a door opening should cost by day and night, what the Hamburg consumer advice centre says, and the Altona court ruling.',
    h1: 'Emergency trades in Hamburg: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Hamburg', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), R = h.P.references;
      return `The Hamburg consumer advice centre has published a clear benchmark for the city: for a simple door opening it considers about ${h.eur(R.vzhh_tag)} by day and about ${h.eur(R.vzhh_nacht)} at night or at weekends reasonable. Our calculator is higher, at ${h.rng(t.bas, t.haut)} on a weekday daytime and ${h.rng(n.bas, n.haut)} at night, because it combines the national ranges from the ADAC and the consumer centres with the 11 percent big-city uplift from the regional price index. Together they give a clear picture: below ${h.eur(R.vzhh_tag)} by day is a lucky find, above ${h.eur(t.alerte)} a reason to refuse. In 2010 the Hamburg-Altona district court decided a case in which 520 euros was charged while an expert considered 200 euros reasonable: usury. The Hamburg consumer advice centre advises people affected.`;
    },
    faqs: (h) => [
      { q: 'What does the Hamburg consumer advice centre consider reasonable?', a: `About ${h.eur(h.P.references.vzhh_tag)} by day and about ${h.eur(h.P.references.vzhh_nacht)} at night or at weekends for a simple door opening, including call-out. It also collects court rulings on locksmiths and advises people affected. Our calculator is slightly higher, because it combines national ranges with the big-city uplift.` },
      { q: 'Is Reformation Day a holiday in Hamburg?', a: 'Yes, since 2018 31 October has been a public holiday in Hamburg. Locksmiths may charge holiday surcharges. The calculator only detects nationwide holidays: choose “Sunday or public holiday” yourself. Ask for the total in euros including that surcharge, and compare it with the Sunday price in our calculator.' },
      { q: 'What did the Altona district court decide?', a: 'In its ruling of 28 June 2010 (316 C 340/09), 520 euros had been charged for a door opening; an expert considered 200 euros reasonable. The court found the price to be usurious. The Hamburg consumer advice centre lists the ruling; it shows that courts work with an expert opinion on the usual price.' },
    ],
    body: (h) => `<h2>Emergency prices in Hamburg</h2>
${grilleVille(h, 'Hamburg', 'top7')}
<h2>Two benchmarks, one result</h2>
<p>The figures from the ${h.src('vzhh', 'Hamburg consumer advice centre')} are a guide to an honest price for a simple opening; our range also includes difficult cases and shows what published prices with the big-city uplift give. The gap is deliberate: we do not want a reputable firm refused just because it is 20 euros above the guide. But anyone asking double is far out on both measures.</p>
<h2>The Altona ruling</h2>
<p>520 euros instead of 200: two and a half times as much. The court saw a clear disproportion and the exploitation of a predicament, the conditions of ${h.src('bgb138', 'section 138 of the Civil Code')}. Anyone in Hamburg facing something similar can turn to the Verbraucherzentrale Hamburg. The steps are set out under ${h.a('notdienst-abzocke', 'scams: what to do')}.</p>`,
  },
});
