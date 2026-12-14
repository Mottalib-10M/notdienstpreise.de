import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'frankfurt',
  group: 'villes',
  order: 5,
  tool: 'prix',
  outil: { defaultVille: 'frankfurt' },
  related: ['notdienst-abzocke', 'schluesseldienst-kosten', 'muenchen', 'stuttgart'],
  sources: ['vzhh', 'adacSchluessel', 'iwRpi', 'adacSchloss'],
  de: {
    slug: 'schluesseldienst-frankfurt-preise',
    nav: 'Frankfurt',
    card: '718 Euro statt 278: das Frankfurter Urteil, und was heute üblich ist.',
    title: 'Schlüsseldienst Frankfurt Preise 2026: fair oder Wucher?',
    description: 'Schlüsseldienst in Frankfurt am Main 2026: Türöffnung, Zylinder, Rohrreinigung tags und nachts, und das Urteil des Amtsgerichts Frankfurt über 718 Euro.',
    h1: 'Notdienst in Frankfurt am Main: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Frankfurt am Main', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), a = est(h, 'tuer_abgeschlossen', 'top7'), c = est(h, 'zylinder', 'top7');
      return `Frankfurt am Main gehört zu den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) mit einem Preisniveau rund 11 Prozent über dem Bundesdurchschnitt laut Regionalem Preisindex. Eine zugefallene Tür kostet hier werktags tagsüber meist ${h.rng(t.bas, t.haut)}, eine abgeschlossene Tür ${h.rng(a.bas, a.haut)}, ein neuer Schließzylinder mit Einbau ${h.rng(c.bas, c.haut)}. Wie weit Rechnungen davon abweichen können, zeigt ein Urteil des Amtsgerichts Frankfurt vom 23. Februar 2006: verlangt waren 718 Euro, ein Gutachten hielt 278 Euro für angemessen, der Vertrag war sittenwidrig. Typisch an solchen Rechnungen ist, dass zur Öffnung ein teurer Zylinder hinzukommt, den niemand bestellt hat. Fragen Sie deshalb vor dem Bohren: warum, und was kostet der neue Zylinder? Die Antwort gehört in den Gesamtpreis, bevor gebohrt wird.`;
    },
    faqs: (h) => [
      { q: 'Was hat das Amtsgericht Frankfurt 2006 entschieden?', a: 'Im Urteil vom 23. Februar 2006 (31 C 3075/05-44) wurden 718 Euro verlangt, ein Gutachten hielt 278 Euro für angemessen. Das Gericht sah den Vertrag als sittenwidrig an. Die Verbraucherzentrale Hamburg führt das Urteil in ihrer Sammlung. Geschuldet war damit nicht der verlangte Betrag, sondern höchstens der übliche Preis.' },
      { q: 'Muss ich einen neuen Zylinder akzeptieren?', a: 'Nein, nicht ohne Zustimmung. Bei einer zugefallenen Tür ist er fast nie nötig. Bei einer abgeschlossenen Tür kann Bohren nötig sein; dann haben Sie ein Recht auf den Preis des Zylinders, bevor er eingebaut wird. Lassen Sie sich den alten Zylinder geben: er zeigt im Streitfall, ob Bohren wirklich nötig war.' },
      { q: 'Welche Feiertage gelten in Hessen zusätzlich?', a: 'Fronleichnam. An diesem Tag gelten in Frankfurt Feiertagszuschläge; der Rechner erkennt ihn nicht automatisch, wählen Sie „Sonntag oder Feiertag“ über „Uhrzeit ändern“. Fronleichnam fällt auf einen Donnerstag im Mai oder Juni, sechzig Tage nach Ostern. Fragen Sie an diesem Tag vor der Anfahrt nach dem Gesamtpreis in Euro.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Frankfurt</h2>
${grilleVille(h, 'Frankfurt am Main', 'top7')}
<h2>718 Euro: wie eine solche Rechnung entsteht</h2>
<p>Die Rechnungen, die vor Gericht landen, folgen oft demselben Muster: ein niedriger Preis am Telefon, vor Ort ein „komplizierter Fall“, gebohrt statt geöffnet, ein Sicherheitszylinder zum Höchstpreis, Nachtzuschlag auf alles, Barzahlung. Jeder Schritt allein wirkt plausibel, zusammen ergibt sich das Zweieinhalbfache. Die ${h.src('vzhh', 'Verbraucherzentrale Hamburg')} führt das Frankfurter Urteil in ihrer Sammlung.</p>
<h2>Was ein Zylinder wirklich kostet</h2>
<p>Der ${h.src('adacSchloss', 'ADAC')} nennt für einen einfachen Zylinder 15 bis 30 Euro Material, für einen Sicherheitszylinder 80 bis 200 Euro. Liegt der Zylinder auf Ihrer Rechnung weit darüber, fragen Sie nach Hersteller und Modell. Den Weg zurück zum Geld beschreibt ${h.a('notdienst-abzocke', 'Abzocke: was tun')}.</p>`,
  },
  en: {
    slug: 'locksmith-frankfurt-prices',
    nav: 'Frankfurt',
    card: '718 euros instead of 278: the Frankfurt ruling, and what is usual today.',
    title: 'Locksmith Frankfurt prices 2026: fair price or usury?',
    description: 'Locksmith costs in Frankfurt in 2026: door opening, cylinder, drain cleaning by day and night, and the Frankfurt district court ruling on a 718-euro bill.',
    h1: 'Emergency trades in Frankfurt am Main: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Frankfurt am Main', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), a = est(h, 'tuer_abgeschlossen', 'top7'), c = est(h, 'zylinder', 'top7');
      return `Frankfurt am Main is one of the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf) with a price level about 11 percent above the national average according to the regional price index. A door that slammed shut costs ${h.rng(t.bas, t.haut)} here on a weekday daytime, a locked door ${h.rng(a.bas, a.haut)}, a new lock cylinder fitted ${h.rng(c.bas, c.haut)}. How far bills can stray from that is shown by a ruling of the Frankfurt district court of 23 February 2006: 718 euros had been charged, an expert considered 278 euros reasonable, and the contract was void as contrary to public policy. Typical of such bills is an expensive cylinder added to the opening that nobody ordered. So ask before any drilling: why, and what does the new cylinder cost?`;
    },
    faqs: (h) => [
      { q: 'What did the Frankfurt district court decide in 2006?', a: 'In its ruling of 23 February 2006 (31 C 3075/05-44), 718 euros had been charged and an expert considered 278 euros reasonable. The court held the contract to be contrary to public policy. The Hamburg consumer advice centre lists the ruling. What was owed was at most the usual price, not the amount demanded.' },
      { q: 'Do I have to accept a new cylinder?', a: 'No, not without your consent. For a door that slammed shut it is almost never needed. For a locked door drilling may be necessary; you are then entitled to the cylinder’s price before it is fitted. Ask to keep the old cylinder: it shows whether drilling was really necessary if you later dispute the bill.' },
      { q: 'Which extra holidays apply in Hesse?', a: 'Corpus Christi. Holiday surcharges apply in Frankfurt on that day; the calculator does not detect it automatically, so choose “Sunday or public holiday” via “change time”. Corpus Christi falls on a Thursday in May or June, sixty days after Easter. On that day, ask for the total price in euros before the firm sets off.' },
    ],
    body: (h) => `<h2>Emergency prices in Frankfurt</h2>
${grilleVille(h, 'Frankfurt am Main', 'top7')}
<h2>718 euros: how such a bill comes about</h2>
<p>Bills that end up in court often follow the same pattern: a low price on the phone, a “complicated case” on site, drilling instead of opening, a security cylinder at top price, a night surcharge on everything, payment in cash. Each step seems plausible on its own; together they add up to two and a half times the fair price. The ${h.src('vzhh', 'Hamburg consumer advice centre')} lists the Frankfurt ruling.</p>
<h2>What a cylinder really costs</h2>
<p>${h.src('adacSchloss', 'the ADAC')} gives 15 to 30 euros in parts for a basic cylinder and 80 to 200 euros for a security cylinder. If the cylinder on your bill is far above that, ask for the make and model. The way back to your money is under ${h.a('notdienst-abzocke', 'scams: what to do')}.</p>`,
  },
});
