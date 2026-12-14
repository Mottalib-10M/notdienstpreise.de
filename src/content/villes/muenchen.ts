import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'muenchen',
  group: 'villes',
  order: 3,
  tool: 'prix',
  outil: { defaultVille: 'muenchen' },
  related: ['schluesseldienst-kosten', 'notdienst-abzocke', 'stuttgart', 'frankfurt'],
  sources: ['iwRpi', 'adacSchluessel', 'vzhh', 'adacRohrbruch'],
  de: {
    slug: 'schluesseldienst-muenchen-preise',
    nav: 'München',
    card: 'Die teuerste Großstadt: warum wir nur 11 Prozent aufschlagen, und das Urteil von 2004.',
    title: 'Schlüsseldienst München Preise 2026: tags, nachts, Wucher',
    description: 'Schlüsseldienst in München 2026: Türöffnung, Rohrreinigung und Klempner tags und nachts, das Münchner Preisniveau, und ein Urteil des Amtsgerichts München.',
    h1: 'Notdienst in München: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'München', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts');
      return `München ist laut Regionalem Preisindex die teuerste Großstadt Deutschlands: das Preisniveau liegt knapp 24 Prozent über dem Bundesdurchschnitt, vor allem wegen der Mieten. Wir schlagen trotzdem nur die 11 Prozent auf, die für alle sieben größten Städte (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) gelten, weil der Index alle Verbraucherpreise misst und Mieten Handwerkerlöhne nur zum Teil erklären. Eine zugefallene Tür kostet in München damit werktags tagsüber meist ${h.rng(t.bas, t.haut)}, nachts, sonn- und feiertags ${h.rng(n.bas, n.haut)}. Liegt ein Münchner Angebot etwas über unserer Spanne, ist das kein Beweis für Abzocke; ein Vielfaches ist es. Schon 2004 hat das Amtsgericht München entschieden, dass 180,96 Euro für eine Türöffnung von drei Minuten zu viel waren: angemessen seien 40 bis 50 Euro gewesen, rund 140 Euro mussten zurückgezahlt werden.`;
    },
    faqs: (h) => [
      { q: 'Warum rechnen wir in München nicht mit 24 Prozent Aufschlag?', a: 'Weil der Index alle Verbraucherpreise misst und der Abstand in München vor allem von den Mieten kommt. Für Handwerkerlöhne gibt es keine Messung nach Stadt. Wir bleiben deshalb beim Wert für alle sieben Großstädte, 11 Prozent, und sagen offen, dass es eine Schätzung ist.' },
      { q: 'Welche Feiertage gelten in München zusätzlich?', a: 'In Bayern sind Heilige Drei Könige, Fronleichnam und Allerheiligen Feiertage, in München außerdem Mariä Himmelfahrt am 15. August. Dann gelten Feiertagszuschläge; der Rechner kennt nur bundesweite Feiertage, wählen Sie „Sonntag oder Feiertag“ selbst. Fragen Sie an diesen Tagen vor der Anfahrt nach dem Gesamtpreis in Euro.' },
      { q: 'Was hat das Amtsgericht München 2004 entschieden?', a: 'Im Urteil vom 27. August 2004 (141 C 27160/03) ging es um 180,96 Euro für drei Minuten Arbeit. Das Gericht hielt 40 bis 50 Euro für angemessen und sprach dem Kunden rund 140 Euro zu. Die Beträge sind von damals und nicht inflationsbereinigt.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in München</h2>
${grilleVille(h, 'München', 'top7')}
<h2>Das Münchner Preisniveau, ehrlich gerechnet</h2>
<p>Der ${h.src('iwRpi', 'Regionale Preisindex')} sieht München knapp 24 Prozent über dem Bundesdurchschnitt, die sieben größten Städte (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) zusammen rund 11 Prozent. Würden wir 24 Prozent aufschlagen, läge die Warnschwelle für eine zugefallene Tür so hoch, dass auch überzogene Preise darunter fielen. Wir wählen die vorsichtigere Zahl: im Zweifel fragen Sie nach, statt zu zahlen.</p>
<h2>Drei Minuten, 180 Euro</h2>
<p>Das Münchner Urteil ist alt, aber lehrreich: die Arbeit dauerte drei Minuten, der Preis lag beim Drei- bis Vierfachen des Angemessenen. Heute wären die Beträge höher, das Verhältnis zählt. Die ${h.src('vzhh', 'Verbraucherzentrale Hamburg')} führt das Urteil in ihrer Sammlung. Hilfe in Bayern gibt die Verbraucherzentrale Bayern; die Schritte zum Zurückfordern stehen unter ${h.a('notdienst-abzocke', 'Abzocke: was tun')}.</p>`,
  },
  en: {
    slug: 'locksmith-munich-prices',
    nav: 'Munich',
    card: 'The dearest big city: why we add only 11 percent, and the 2004 ruling.',
    title: 'Locksmith Munich prices 2026: day, night and usury limits',
    description: 'Locksmith costs in Munich in 2026: door opening, drain cleaning and plumber by day and night, Munich’s price level, and a 2004 ruling by a Munich local court.',
    h1: 'Emergency trades in Munich: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Munich', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts');
      return `According to the regional price index, Munich is Germany’s most expensive big city: its price level is almost 24 percent above the national average, mainly because of rents. We still add only the 11 percent that applies to all seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf), because the index covers all consumer prices and rents explain trade wages only in part. A door that slammed shut therefore costs ${h.rng(t.bas, t.haut)} in Munich on a weekday daytime and ${h.rng(n.bas, n.haut)} at night, on Sundays and holidays. A Munich quote slightly above our range is no proof of a rip-off; a multiple is. As early as 2004 the Munich district court ruled that 180.96 euros for a three-minute door opening was too much: 40 to 50 euros would have been reasonable, and about 140 euros had to be refunded.`;
    },
    faqs: (h) => [
      { q: 'Why not add 24 percent in Munich?', a: 'Because the regional price index covers all consumer prices and Munich’s gap comes mainly from rents. There is no city-level measure of trade wages. So we keep the value for all seven big cities, 11 percent, and say openly that it is an estimate.' },
      { q: 'Which extra public holidays apply in Munich?', a: 'In Bavaria, Epiphany, Corpus Christi and All Saints’ Day are holidays, and in Munich also the Assumption on 15 August. Holiday surcharges then apply; the calculator only knows nationwide holidays, so choose “Sunday or public holiday” yourself. On those days, ask for the total in euros before the firm sets off.' },
      { q: 'What did the Munich district court decide in 2004?', a: 'In its ruling of 27 August 2004 (141 C 27160/03) the case concerned 180.96 euros for three minutes of work. The court considered 40 to 50 euros reasonable and awarded the customer about 140 euros. The amounts are from that time and not adjusted for inflation.' },
    ],
    body: (h) => `<h2>Emergency prices in Munich</h2>
${grilleVille(h, 'Munich', 'top7')}
<h2>Munich’s price level, honestly counted</h2>
<p>The ${h.src('iwRpi', 'regional price index')} puts Munich almost 24 percent above the national average, the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf) together about 11 percent. If we added 24 percent, the alert threshold for a slammed door would be so high that even inflated prices would fall below it. We choose the more cautious figure: when in doubt, ask rather than pay.</p>
<h2>Three minutes, 180 euros</h2>
<p>The Munich ruling is old but instructive: the work took three minutes and the price was three to four times what was reasonable. Today the amounts would be higher; the ratio is what counts. The ${h.src('vzhh', 'Hamburg consumer advice centre')} lists the ruling in its collection. In Bavaria, the Verbraucherzentrale Bayern helps; how to claim money back is under ${h.a('notdienst-abzocke', 'scams: what to do')}.</p>`,
  },
});
