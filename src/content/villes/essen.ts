import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'essen',
  group: 'villes',
  order: 10,
  tool: 'prix',
  outil: { defaultVille: 'essen', facture: true },
  related: ['notdienst-abzocke', 'dortmund', 'duesseldorf', 'schluesseldienst-kosten'],
  sources: ['vzhh', 'bgb138', 'adacSchluessel', 'stgb291'],
  de: {
    slug: 'schluesseldienst-essen-preise',
    nav: 'Essen',
    card: 'Das Landgericht Essen und die Grenze beim Dreifachen: was das für Ihre Rechnung heißt.',
    title: 'Schlüsseldienst Essen Preise 2026: das Urteil zum Dreifachen',
    description: 'Schlüsseldienst in Essen 2026: Türöffnung tags und nachts, und was das Landgericht Essen 2019 entschied: Vertrag nichtig über dem Dreifachen des Üblichen.',
    h1: 'Notdienst in Essen: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Essen', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts');
      return `Das Landgericht Essen hat am 8. Oktober 2019 (15 S 263/18) einen Schlüsseldienst-Vertrag für nichtig erklärt, weil der Preis über dem Dreifachen des Durchschnittspreises lag. Gerichte kippen erst ab etwa dem Dreifachen, unsere Grenze zum Ablehnen liegt viel tiefer. Liegt ein Preis dazwischen, lehnen Sie ihn ab, auch wenn ein Gericht ihn vielleicht noch nicht als Wucher sehen würde. Für eine zugefallene Tür in Essen, die werktags tagsüber meist ${h.rng(t.bas, t.haut)} kostet, liegt dieser Bereich bei ${h.eur(t.wucher)}; nachts, bei üblichen ${h.rng(n.bas, n.haut)}, bei ${h.eur(n.wucher)}. Wer darüber bezahlt hat, hat gute Argumente, den Unterschied zurückzufordern. Essen gehört nicht zu den sieben Städten mit höherem Preisniveau laut Regionalem Preisindex; wir rechnen mit bundesweiten Preisen. Tippen Sie oben den Betrag Ihrer Rechnung ein: der Rechner sagt, wo er liegt und was Sie tun können.`;
    },
    faqs: (h) => [
      { q: 'Was genau hat das Landgericht Essen entschieden?', a: 'Im Berufungsurteil vom 8. Oktober 2019 (15 S 263/18) war der Vertrag mit einem Schlüsseldienst nichtig, weil der Preis mehr als das Dreifache des Durchschnittspreises betrug. Das Gericht stützte sich auf § 138 Bürgerliches Gesetzbuch: auffälliges Missverhältnis und Ausnutzung einer Zwangslage.' },
      { q: 'Ist das Dreifache eine feste Grenze?', a: 'Nein. Es ist die Größenordnung, ab der dieses Gericht entschieden hat; andere Gerichte haben auch bei etwa dem Zweieinhalbfachen Wucher gesehen. Jedes Gericht prüft den Einzelfall, oft mit einem Gutachten über den üblichen Preis. Unser Rechner zeigt die Schwelle deshalb nur als Orientierung, nicht als Grenze.' },
      { q: 'Muss ich in Essen klagen, um Geld zurückzubekommen?', a: 'Nicht unbedingt. Zuerst schriftlich zurückfordern, mit Frist. Viele Firmen zahlen, wenn die Verbraucherzentrale Nordrhein-Westfalen eingeschaltet ist. Eine Klage beim Amtsgericht ist der letzte Schritt. Kleine Forderungen gehen zum Amtsgericht, dort brauchen Sie in der Regel keinen Anwalt. Eine Rechtsschutzversicherung kann die Kosten übernehmen.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Essen</h2>
${grilleVille(h, 'Essen', 'autre')}
<h2>Der Wucher-Bereich für jedes Problem</h2>
${h.table(['Ihr Problem', 'Montag bis Freitag 8–18 Uhr', 'Nachts, Sonn- und Feiertag'], h.M.INTERVENTIONS.map((id) => [h.P.interventions[id].court.de, h.eur(h.M.estimer(id, 'tag').wucher), h.eur(h.M.estimer(id, 'nachts').wucher)]), 'Dreimal die Mitte des üblichen Preises, übriges Deutschland', ['l', 'r', 'r'])}
<p class="-mt-4 mb-6 text-sm text-navy-800" data-regle>Diese Wucher-Schwelle ist nicht die Grenze zum Ablehnen: abgelehnt wird schon über dem höchsten veröffentlichten Preis plus 10 Prozent (Tabelle oben).</p>
<p>Das ist kein Preis, den Sie zahlen sollten, sondern der Bereich, ab dem das ${h.src('vzhh', 'von der Verbraucherzentrale Hamburg zitierte')} Essener Urteil greift. Zwischen „ablehnen über“ und diesem Bereich liegt ein Preis, den Sie ablehnen, aber nicht unbedingt vor Gericht bringen sollten.</p>
<h2>Nach der Rechnung</h2>
<p>Ein nichtiger Vertrag heißt nicht, dass Sie nichts zahlen: geschuldet ist der übliche Wert der Arbeit. Fordern Sie den Unterschied zurück. Die Schritte stehen unter ${h.a('notdienst-abzocke', 'Abzocke: was tun')}.</p>`,
  },
  en: {
    slug: 'locksmith-essen-prices',
    nav: 'Essen',
    card: 'The Essen regional court and the three-times line: what it means for your bill.',
    title: 'Locksmith Essen prices 2026: the three-times ruling',
    description: 'Locksmith costs in Essen in 2026: door opening by day and night, and the 2019 Essen court ruling: a contract is void above three times the average price.',
    h1: 'Emergency trades in Essen: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Essen', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts');
      return `On 8 October 2019 the Essen regional court (15 S 263/18) declared a locksmith contract void because the price was more than three times the average price. Courts only strike contracts down from about three times the usual price, while our limit for refusing is far lower. If a price falls in between, refuse it, even if a court might not yet see it as usury. For a door that slammed shut in Essen, which usually costs ${h.rng(t.bas, t.haut)} on a weekday daytime, that range starts at ${h.eur(t.wucher)}; at night, with a usual ${h.rng(n.bas, n.haut)}, at ${h.eur(n.wucher)}. If you paid more than that, you have strong arguments to claim the difference back. Essen is not one of the seven cities with a higher price level according to the regional price index; we use national prices. Type the amount on your bill above: the calculator tells you where it stands.`;
    },
    faqs: (h) => [
      { q: 'What exactly did the Essen regional court decide?', a: 'In its appeal ruling of 8 October 2019 (15 S 263/18), a contract with a locksmith was void because the price was more than three times the average price. The court relied on section 138 of the Civil Code: a clear disproportion and exploitation of a predicament.' },
      { q: 'Is three times a fixed limit?', a: 'No. It is the order of magnitude at which this court ruled; other courts have found usury at about two and a half times. Every court looks at the individual case, often with an expert opinion on the usual price.' },
      { q: 'Do I have to sue in Essen to get money back?', a: 'Not necessarily. First claim it back in writing with a deadline. Many firms pay once the North Rhine-Westphalia consumer centre is involved. Suing in the local court is the last step. Small claims go to the local court, the Amtsgericht, where you usually do not need a lawyer. Legal expenses insurance may cover the cost.' },
    ],
    body: (h) => `<h2>Emergency prices in Essen</h2>
${grilleVille(h, 'Essen', 'autre')}
<h2>The usury range for each problem</h2>
${h.table(['Your problem', 'Weekdays 8 am–6 pm', 'Night, Sunday and holiday'], h.M.INTERVENTIONS.map((id) => [h.P.interventions[id].court.en, h.eur(h.M.estimer(id, 'tag').wucher), h.eur(h.M.estimer(id, 'nachts').wucher)]), 'Three times the middle of the usual price, outside the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf)', ['l', 'r', 'r'])}
<p class="-mt-4 mb-6 text-sm text-navy-800" data-regle>This usury threshold is not the refusal limit: you already refuse above the highest published price plus 10 percent (table above).</p>
<p>This is not a price you should pay, but the range at which the Essen ruling, ${h.src('vzhh', 'as cited by the Hamburg consumer advice centre')}, applies. Between “refuse above” and this range lies a price you should refuse but not necessarily take to court.</p>
<h2>After the bill</h2>
<p>A void contract does not mean you pay nothing: the usual value of the work is owed. Claim the difference back. The steps are under ${h.a('notdienst-abzocke', 'scams: what to do')}.</p>`,
  },
});
