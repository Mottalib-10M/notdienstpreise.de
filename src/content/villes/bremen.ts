import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'bremen',
  group: 'villes',
  order: 11,
  tool: 'prix',
  outil: { defaultVille: 'bremen' },
  related: ['rohrreinigung-kosten', 'notdienst-wer-zahlt', 'hamburg', 'dortmund'],
  sources: ['adacToilette', 'adacRohrMfh', 'bgb535', 'trustlocalRohr'],
  de: {
    slug: 'notdienst-bremen-preise',
    nav: 'Bremen',
    card: 'Toilette verstopft in Bremen: was es kostet, und wann der Vermieter zahlt.',
    title: 'Notdienst Bremen Preise 2026: Toilette, Tür, Rohrbruch',
    description: 'Notdienst in Bremen 2026: was verstopfte Toilette, zugefallene Tür und Rohrbruch tags und nachts kosten, wann der Vermieter zahlt, und der Reformationstag.',
    h1: 'Notdienst in Bremen: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Bremen', 'autre'),
    resume: (h) => {
      const t = est(h, 'toilette', 'autre'), ts = est(h, 'toilette', 'autre', 'sonntag'), z = est(h, 'tuer_zugefallen', 'autre');
      return `Eine verstopfte Toilette ist einer der häufigsten Notfälle, und einer, bei dem sich Warten oft lohnt. In Bremen rechnen wir mit bundesweiten Preisen: werktags tagsüber meist ${h.rng(t.bas, t.haut)}, sonn- und feiertags ${h.rng(ts.bas, ts.haut)}. Der ADAC rät: gibt es eine zweite Toilette oder läuft das Wasser noch langsam ab, reicht oft ein Termin am nächsten Werktag. Wer zahlt, hängt davon ab, wo die Verstopfung sitzt. In einem Mehrfamilienhaus trägt laut ADAC meist der Vermieter die Kosten, wenn sich die Ursache keinem Mieter zuordnen lässt; nur wer die Verstopfung nachweislich verursacht hat, etwa durch Feuchttücher, zahlt selbst. Für eine zugefallene Tür in Bremen sind werktags tagsüber ${h.rng(z.bas, z.haut)} üblich. Seit 2018 ist der Reformationstag in Bremen Feiertag, mit Feiertagszuschlägen.`;
    },
    faqs: (h) => [
      { q: 'Soll ich die verstopfte Toilette am Sonntag sofort reparieren lassen?', a: 'Nur wenn es keine zweite Toilette gibt oder Wasser überzulaufen droht. Sonst sparen Sie mit einem Termin am Montag den Zuschlag. Nicht mehrfach spülen, solange das Wasser steht. Rufen Sie jetzt an, fragen Sie vor der Anfahrt nach dem Gesamtpreis mit Sonntagszuschlag in Euro und vergleichen Sie mit dem Rechner.' },
      { q: 'Zahlt in Bremen der Vermieter die Rohrreinigung?', a: 'Bei einer gemeinsamen Leitung ohne nachweisbaren Verursacher meist ja. Melden Sie die Verstopfung sofort und lassen Sie, wenn möglich, die Hausverwaltung die Firma beauftragen. Beauftragen Sie ohne Rückfrage selbst eine Firma, kann der Vermieter die Erstattung verweigern; notieren Sie, wann Sie ihn zu erreichen versucht haben.' },
      { q: 'Ist der 31. Oktober in Bremen ein Feiertag?', a: 'Ja, seit 2018 ist der Reformationstag in Bremen gesetzlicher Feiertag. Betriebe dürfen Feiertagszuschläge berechnen; der Rechner erkennt ihn nicht automatisch. Wählen Sie dann unter „Uhrzeit ändern“ den Eintrag „Sonntag oder Feiertag“, um den passenden Preis zu sehen, und fragen Sie vor der Anfahrt nach dem Gesamtpreis in Euro.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Bremen</h2>
${grilleVille(h, 'Bremen', 'autre')}
<h2>Toilette: warum die Spannen so weit auseinandergehen</h2>
<p>Kurz: zwei Quellen nennen für die Toilette verschiedene Preise; wir nehmen den mittleren Wert.</p>
<details class="my-3"><summary class="cursor-pointer font-semibold text-accent-700 underline">Woher die Zahlen kommen ▾</summary><p>Für dieselbe verstopfte Toilette nennt ${h.src('trustlocalRohr', 'das Preisportal trustlocal')} 80 bis 250 Euro, der ${h.src('adacToilette', 'ADAC')} 250 bis 300 Euro. Der Unterschied liegt im Aufwand: eine Verstopfung im Siphon des WCs löst eine Saugglocke oder Spirale in Minuten, eine Verstopfung im Fallrohr braucht eine Maschine. Wir nehmen den Median (den mittleren Wert: die Hälfte der Preise liegt darunter, die Hälfte darüber) beider Quellen. Fragen Sie am Telefon nach beiden Preisen.</p></details>
<h2>Mieter in Bremen: zuerst die Hausverwaltung</h2>
<p>Nach ${h.src('bgb535', '§ 535 Bürgerliches Gesetzbuch')} hält der Vermieter die Leitungen instand. Der ${h.src('adacRohrMfh', 'ADAC')} beschreibt, dass die Kosten ohne nachweisbaren Verursacher beim Vermieter liegen und über die Nebenkosten auf alle Mieter umgelegt werden können. Alles Weitere unter ${h.a('notdienst-wer-zahlt', 'wer zahlt')}.</p>`,
  },
  en: {
    slug: 'emergency-trades-bremen-prices',
    nav: 'Bremen',
    card: 'Blocked toilet in Bremen: what it costs, and when the landlord pays.',
    title: 'Emergency trades Bremen 2026: toilet, door and burst pipe',
    description: 'Emergency call-outs in Bremen in 2026: blocked toilet, door pulled shut and burst pipe by day and night, when the landlord pays, and Reformation Day too.',
    h1: 'Emergency trades in Bremen: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Bremen', 'autre'),
    resume: (h) => {
      const t = est(h, 'toilette', 'autre'), ts = est(h, 'toilette', 'autre', 'sonntag'), z = est(h, 'tuer_zugefallen', 'autre');
      return `A blocked toilet is one of the most common emergencies, and one where waiting often pays. In Bremen we use national prices: usually ${h.rng(t.bas, t.haut)} on a weekday daytime and ${h.rng(ts.bas, ts.haut)} on Sundays and holidays. The ADAC advises that if there is a second toilet or the water still drains slowly, an appointment on the next working day is often enough. Who pays depends on where the blockage is. In a block of flats, according to the ADAC, the landlord usually bears the cost if the cause cannot be traced to a tenant; only whoever demonstrably caused it, for instance with wet wipes, pays. For a door that slammed shut in Bremen, ${h.rng(z.bas, z.haut)} is usual on a weekday daytime. Since 2018 Reformation Day has been a public holiday in Bremen, with holiday surcharges.`;
    },
    faqs: (h) => [
      { q: 'Should I have a blocked toilet fixed straight away on a Sunday?', a: 'Only if there is no second toilet or water threatens to overflow. Otherwise a Monday appointment saves the surcharge. Do not keep flushing while the water is standing. If you call now, ask for the total price with the Sunday surcharge in euros before the firm sets off, and compare it with the calculator.' },
      { q: 'Does the landlord in Bremen pay for drain cleaning?', a: 'For a shared pipe with no provable cause, usually yes. Report the blockage at once and, if possible, let the building management hire the firm. If you hire a firm yourself without asking, the landlord may refuse to reimburse you, so keep a record of when you tried to reach them.' },
      { q: 'Is 31 October a public holiday in Bremen?', a: 'Yes, since 2018 Reformation Day has been a statutory holiday in Bremen. Firms may charge holiday surcharges; the calculator does not detect it automatically. Choose “Sunday or public holiday” under “change time” to see the right price, and ask the firm for the total in euros before it sets off.' },
    ],
    body: (h) => `<h2>Emergency prices in Bremen</h2>
${grilleVille(h, 'Bremen', 'autre')}
<h2>Toilets: why the ranges differ so much</h2>
<p>In short: two sources give different prices for a toilet; we take the middle value.</p>
<details class="my-3"><summary class="cursor-pointer font-semibold text-accent-700 underline">Where the figures come from ▾</summary><p>For the same blocked toilet, ${h.src('trustlocalRohr', 'the price portal trustlocal')} gives 80 to 250 euros, ${h.src('adacToilette', 'the ADAC')} 250 to 300 euros. The difference is the effort: a blockage in the toilet’s trap clears with a plunger or spiral in minutes, one in the downpipe needs a machine. We take the median (the middle value: half the prices are below it, half above) of both sources. Ask for both prices on the phone.</p></details>
<h2>Tenants in Bremen: building management first</h2>
<p>Under ${h.src('bgb535', 'section 535 of the Civil Code')} the landlord maintains the pipes. ${h.src('adacRohrMfh', 'the ADAC')} explains that without a provable cause the cost falls on the landlord and can be passed on to all tenants through the service charges. More under ${h.a('notdienst-wer-zahlt', 'who pays')}.</p>`,
  },
});
