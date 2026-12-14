import { defineGuide, type Helpers } from '../../lib/guide-types';
import { grilleVille } from '../../lib/ville';

const ex = (h: Helpers) => ({ w: h.M.estimer('waschbecken'), t: h.M.estimer('toilette'), ts: h.M.estimer('toilette', 'sonntag'), wa: h.M.estimer('waschbecken', 'abends'), ta: h.M.estimer('toilette', 'abends'), wn: h.M.estimer('waschbecken', 'nachts'), hla: h.M.estimer('hauptleitung', 'abends'), hl: h.M.estimer('hauptleitung'), hln: h.M.estimer('hauptleitung', 'nachts') });

export default defineGuide({
  id: 'rohrreinigung-kosten',
  group: 'notdienst',
  order: 2,
  tool: 'prix',
  outil: { gewerk: 'rohr' },
  related: ['notdienst-wer-zahlt', 'notdienst-abzocke', 'dortmund', 'bremen'],
  sources: ['trustlocalRohr', 'adacToilette', 'adacRohrMfh', 'vzRohr'],
  de: {
    slug: 'rohrreinigung-kosten',
    nav: 'Rohrreinigung',
    card: 'Waschbecken, Toilette oder Hauptleitung verstopft: was die Reinigung jetzt kostet.',
    title: 'Rohrreinigung Kosten 2026: Toilette, Abfluss, Notdienst',
    description: 'Was kostet die Rohrreinigung 2026? Verstopftes Waschbecken, Toilette oder Hauptleitung, werktags und im Notdienst, mit Warnschwelle und dem Meter-Trick.',
    h1: 'Rohrreinigung: was eine verstopfte Leitung 2026 kosten darf',
    intro: (h) => { const e = ex(h); return `Rohrreinigung, Kosten außerhalb der 7 Großstädte, Waschbecken oder Spüle verstopft: Montag bis Freitag 8–18 Uhr ${h.rng(e.w.bas, e.w.haut)}, abends und samstags ${h.rng(e.wa.bas, e.wa.haut)}, nachts, sonn- und feiertags ${h.rng(e.wn.bas, e.wn.haut)}. Toilette verstopft, werktags: ${h.rng(e.t.bas, e.t.haut)}. In Berlin, München & Co. rund 11 % mehr. Ihr Preis für jetzt: Problem antippen.`; },
    resume: (h) => {
      const e = ex(h);
      return `Kurz: die Preise stammen aus zwei veröffentlichten Quellen, einem Preisportal und dem ADAC; wo sie auseinandergehen, nehmen wir den mittleren Wert. Eine einfache Verstopfung im Waschbecken oder in der Dusche kostet laut dem Preisportal trustlocal werktags tagsüber ${h.rng(e.w.bas, e.w.haut)}, mit Anfahrt und Mehrwertsteuer. Bei der Toilette gehen die Angaben auseinander: das Preisportal trustlocal nennt 80 bis 250 Euro, der ADAC 250 bis 300 Euro; wir nehmen den Median (den mittleren Wert: die Hälfte der Preise liegt darunter, die Hälfte darüber), ${h.rng(e.t.bas, e.t.haut)}. Ist die Hauptleitung betroffen, kommen mehrere Abflüsse gleichzeitig nicht mehr frei oder drückt Wasser hoch, braucht es eine Maschine und oft eine Kamera: ${h.rng(e.hl.bas, e.hl.haut)}. Sonntags kostet die Toilette ${h.rng(e.ts.bas, e.ts.haut)}. Die Verbraucherzentrale warnt vor einer Abrechnung nach Metern Spirale oder nach angefangenen Viertelstunden ohne vorherige Zusage: so wird aus einem kleinen Einsatz eine Rechnung über mehrere hundert Euro. Vereinbaren Sie deshalb vorher einen Höchstbetrag.`;
    },
    faqs: (h) => [
      { q: 'Wann reicht ein Termin am nächsten Werktag?', a: 'Wenn das Wasser noch langsam abläuft und es eine zweite Toilette oder einen zweiten Abfluss gibt. Dann sparen Sie den Zuschlag von 50 bis 100 Prozent. Sofort braucht es den Notdienst, wenn Wasser überzulaufen droht oder Abwasser aus einem anderen Abfluss hochkommt.' },
      { q: 'Darf die Firma nach Metern abrechnen?', a: 'Ja, wenn das vorher so vereinbart ist und Sie den Preis je Meter kennen. Lassen Sie sich die Meter auf der Rechnung zeigen und fragen Sie vor Beginn nach dem Höchstbetrag. Eine Kamerabefahrung muss nicht bei jeder Verstopfung sein: fragen Sie, wozu sie dient.' },
      { q: 'Wer zahlt die verstopfte Hauptleitung im Mehrfamilienhaus?', a: 'Meist der Vermieter, laut ADAC auch dann, wenn sich die Ursache nicht einem Mieter zuordnen lässt. Melden Sie die Verstopfung sofort der Hausverwaltung, bevor Sie selbst eine Firma rufen. Wer nachweislich verursacht hat, etwa durch Feuchttücher, zahlt selbst. Die Kosten können über die Nebenkosten auf alle Mieter umgelegt werden.' },
    ],
    body: (h) => `<h2>Rohrreinigung nach Uhrzeit</h2>
${grilleVille(h, 'Außerhalb der 7 Großstädte (in Berlin, München & Co. rund 11 % mehr)', 'autre', h.M.interventionsDe('rohr'))}
<p>In den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) rechnen wir rund 11 Prozent dazu. Tippen Sie im Rechner oben auf Ihr Problem, dann sehen Sie den Preis für die aktuelle Uhrzeit.</p>
<h2>Was Sie vorher selbst versuchen können</h2>
<p>Bei Waschbecken und Dusche hilft oft eine Saugglocke oder das Abschrauben des Siphons unter dem Becken, mit einem Eimer darunter. Chemische Abflussreiniger lösen Haare, greifen aber alte Rohre an und machen dem Monteur die Arbeit gefährlicher; sagen Sie ihm, wenn Sie einen benutzt haben. Bei der Toilette: nicht mehrfach spülen, wenn das Wasser schon steht.</p>
<h2>Die üblichen Tricks auf der Rechnung</h2>
<ul>
<li>Meterpreise für die Spirale, die erst auf der Rechnung auftauchen.</li>
<li>Abrechnung in angefangenen Viertelstunden zu hohen Stundensätzen, statt eines Pauschalpreises.</li>
<li>Kamerabefahrung oder Hochdruckspülung, die nicht abgesprochen war.</li>
<li>Zuschlag auf Material und Maschinen: zulässig ist er nur auf Arbeit und Anfahrt.</li>
</ul>
<p>Fragen Sie am Telefon: was kostet es insgesamt, wenn die Verstopfung im Siphon oder in der Toilette sitzt, und was, wenn die Maschine nötig ist? Ein seriöser Betrieb nennt beide Beträge.</p>`,
  },
  en: {
    slug: 'drain-cleaning-cost-germany',
    nav: 'Drain cleaning',
    card: 'Sink, toilet or main drain blocked: what clearing it costs right now.',
    title: 'Drain cleaning cost Germany 2026: toilet, sink, emergency',
    description: 'What drain cleaning costs in Germany in 2026: blocked sink, toilet or main drain, weekday and emergency rates, an alert threshold and the per-metre trick.',
    h1: 'Drain cleaning in Germany: what a blocked drain should cost in 2026',
    intro: (h) => { const e = ex(h); return `Drain cleaning cost outside the 7 big cities, blocked sink: Monday to Friday 8 am–6 pm ${h.rng(e.w.bas, e.w.haut)}, evenings and Saturdays ${h.rng(e.wa.bas, e.wa.haut)}, at night, on Sundays and holidays ${h.rng(e.wn.bas, e.wn.haut)}. Blocked toilet, weekdays: ${h.rng(e.t.bas, e.t.haut)}. In Berlin, Munich & co. about 11% more. Your price for right now: tap your problem.`; },
    resume: (h) => {
      const e = ex(h);
      return `In short: the prices come from two published sources, a price portal and the ADAC; where they differ, we take the middle value. A simple blockage in a sink or shower costs ${h.rng(e.w.bas, e.w.haut)} on a weekday daytime according to the price portal trustlocal, with call-out and VAT. For a toilet the figures differ: the price portal trustlocal gives 80 to 250 euros, the ADAC 250 to 300 euros; we take the median (the middle value: half the prices are below it, half above), ${h.rng(e.t.bas, e.t.haut)}. If the main drain is affected, several drains stop clearing at once or water pushes back up, a machine and often a camera are needed: ${h.rng(e.hl.bas, e.hl.haut)}. On a Sunday the toilet costs ${h.rng(e.ts.bas, e.ts.haut)}. The consumer advice centre warns about billing per metre of spiral cable or per quarter hour started without prior agreement: that is how a small job becomes a bill of several hundred euros.`;
    },
    faqs: (h) => [
      { q: 'When can a blocked drain wait until the next working day?', a: 'When water still drains slowly and there is a second toilet or drain. You then save the 50 to 100 percent surcharge. You need the emergency service straight away if water threatens to overflow or sewage comes up through another drain.' },
      { q: 'Can the firm bill per metre of cable?', a: 'Yes, if that was agreed beforehand and you know the price per metre. Ask to see the metres on the invoice and ask for a maximum amount before work starts. A camera inspection is not needed for every blockage: ask what it is for.' },
      { q: 'Who pays for a blocked main drain in a block of flats?', a: 'Usually the landlord, according to the ADAC also when the cause cannot be traced to one tenant. Report the blockage to the building management straight away, before calling a firm yourself. Whoever demonstrably caused it, for instance with wet wipes, pays.' },
    ],
    body: (h) => `<h2>Drain cleaning cost in Germany by time of day</h2>
${grilleVille(h, 'Outside the 7 big cities (in Berlin, Munich & co. about 11% more)', 'autre', h.M.interventionsDe('rohr'))}
<p>In the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf) we add about 11 percent. Tap your problem in the calculator above to see the price for the current time.</p>
<h2>What you can try yourself first</h2>
<p>For a sink or shower, a plunger often helps, or unscrewing the trap under the basin with a bucket underneath. Chemical drain cleaners dissolve hair but attack old pipes and make the fitter’s work more dangerous; tell them if you used one. For a toilet: do not keep flushing when the water is already standing.</p>
<h2>The usual tricks on the bill</h2>
<ul>
<li>Per-metre prices for the spiral cable that only appear on the invoice.</li>
<li>Billing in quarter hours started at high hourly rates instead of a flat price.</li>
<li>A camera inspection or high-pressure jetting that was never agreed.</li>
<li>A surcharge on parts and machines: it is only allowed on labour and call-out.</li>
</ul>
<p>Ask on the phone: what is the total if the blockage is in the trap or the toilet, and what if the machine is needed? A reputable firm gives both amounts.</p>`,
  },
});
