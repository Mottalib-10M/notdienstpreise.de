import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'duesseldorf',
  group: 'villes',
  order: 7,
  tool: 'prix',
  outil: { defaultVille: 'duesseldorf' },
  related: ['klempner-notdienst-kosten', 'notdienst-wer-zahlt', 'koeln', 'essen'],
  sources: ['adacRohrbruch', 'bgb535', 'iwRpi', 'adacElektriker'],
  de: {
    slug: 'klempner-notdienst-duesseldorf-preise',
    nav: 'Düsseldorf',
    card: 'Rohrbruch in Düsseldorf: was der Notdienst kostet und welche Versicherung zahlt.',
    title: 'Klempner Notdienst Düsseldorf 2026: Rohrbruch, Preise',
    description: 'Klempner-Notdienst in Düsseldorf 2026: was Rohrbruch, undichtes Rohr und Wasserhahn tags und nachts kosten, wer zahlt, und die Schritte bis zur Versicherung.',
    h1: 'Notdienst in Düsseldorf: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Düsseldorf', 'top7', 'klempner'),
    resume: (h) => {
      const r = est(h, 'rohrbruch', 'top7'), rn = est(h, 'rohrbruch', 'top7', 'nachts'), u = est(h, 'rohr_undicht', 'top7'), k = est(h, 'kleinreparatur', 'top7');
      return `Ein geplatztes Rohr gehört zu den teuersten Notfällen in diesem Rechner, weil neben der Notabdichtung oft schon Reparatur und Material anfallen. Der ADAC nennt bundesweit 200 bis 500 Euro; mit dem Großstadt-Aufschlag von rund 11 Prozent, den der Regionale Preisindex für Düsseldorf und die anderen sechs größten Städte misst, sind das ${h.rng(r.bas, r.haut)} werktags tagsüber und ${h.rng(rn.bas, rn.haut)} nachts, sonn- und feiertags. Ein undichtes Rohr kostet ${h.rng(u.bas, u.haut)}, ein kaputter Wasserhahn oder Spülkasten nach unserer Schätzung ${h.rng(k.bas, k.haut)}. Entscheidender als der Preis ist oft die Frage, wer zahlt: in der Mietwohnung der Vermieter, beim Eigentümer die Wohngebäudeversicherung für Leitung und Gebäude, die Hausratversicherung für Möbel. Melden Sie den Schaden, bevor größere Arbeiten beginnen.`;
    },
    faqs: (h) => [
      { q: 'Was zahle ich bei einem Rohrbruch in einer Düsseldorfer Mietwohnung?', a: 'In der Regel nichts für die Leitung: der Vermieter muss die Wohnung nach § 535 Bürgerliches Gesetzbuch in gebrauchsfähigem Zustand halten. Ihre eigenen Möbel und Geräte deckt Ihre Hausratversicherung. Informieren Sie den Vermieter sofort und dokumentieren Sie den Schaden mit Fotos.' },
      { q: 'Muss ich den Notdienst nehmen, den die Versicherung schickt?', a: 'Nicht immer, aber es ist oft einfacher: viele Versicherer haben Partnerbetriebe und zahlen dann direkt. Rufen Sie die Schadenhotline vor dem Notdienst an, wenn es die Lage erlaubt. Beauftragen Sie selbst eine Firma, heben Sie Rechnung und Fotos auf: die Versicherung prüft trotzdem, ob der Preis angemessen war.' },
      { q: 'Welche Feiertage gelten in Düsseldorf zusätzlich?', a: 'In Nordrhein-Westfalen Fronleichnam und Allerheiligen. An diesen Tagen gelten Feiertagszuschläge; wählen Sie im Rechner „Sonntag oder Feiertag“ selbst. Fronleichnam fällt auf einen Donnerstag im Mai oder Juni, Allerheiligen auf den 1. November. Fragen Sie an diesen Tagen vor der Anfahrt nach dem Gesamtpreis in Euro.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Düsseldorf</h2>
${grilleVille(h, 'Düsseldorf', 'top7')}
<h2>Nach dem Rohrbruch: die Reihenfolge</h2>
<ol>
<li>Hauptwasserhahn zu, bei Wasser nahe Steckdosen die Sicherung aus.</li>
<li>Fotos und ein kurzes Video, mit Uhrzeit.</li>
<li>Vermieter oder Hausverwaltung, als Eigentümer die Wohngebäudeversicherung.</li>
<li>Notdienst nur für die Notabdichtung, mit Gesamtpreis am Telefon.</li>
<li>Die eigentliche Reparatur am Werktag, nach Rücksprache mit Versicherung oder Vermieter.</li>
</ol>
<h2>Was nicht in der Spanne steckt</h2>
<p>Leckortung mit Messgeräten, Öffnen und Schließen von Wänden und Bautrocknung kosten oft mehr als die Abdichtung selbst und laufen meist über die Versicherung. Unsere Spanne nach ${h.src('adacRohrbruch', 'ADAC')} umfasst Anfahrt, Notabdichtung und kleine Reparatur. Mehr zur Kostenfrage unter ${h.a('notdienst-wer-zahlt', 'wer zahlt')}.</p>`,
  },
  en: {
    slug: 'emergency-plumber-duesseldorf-prices',
    nav: 'Düsseldorf',
    card: 'Burst pipe in Düsseldorf: what the emergency plumber costs and which insurer pays.',
    title: 'Emergency plumber Düsseldorf 2026: burst pipe and prices',
    description: 'What an emergency plumber costs in Düsseldorf in 2026: burst pipe, leaking pipe, tap by day and night, who pays, and the steps through to the insurance claim.',
    h1: 'Emergency trades in Düsseldorf: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Düsseldorf', 'top7', 'klempner'),
    resume: (h) => {
      const r = est(h, 'rohrbruch', 'top7'), rn = est(h, 'rohrbruch', 'top7', 'nachts'), u = est(h, 'rohr_undicht', 'top7'), k = est(h, 'kleinreparatur', 'top7');
      return `A burst pipe is one of the most expensive emergencies in this calculator, because besides the emergency seal there are often repair and parts. The ADAC gives 200 to 500 euros nationally; with the big-city uplift of about 11 percent that the regional price index measures for Düsseldorf and the other six largest cities, that is ${h.rng(r.bas, r.haut)} on a weekday daytime and ${h.rng(rn.bas, rn.haut)} at night, on Sundays and holidays. A leaking pipe costs ${h.rng(u.bas, u.haut)}, a broken tap or cistern by our estimate ${h.rng(k.bas, k.haut)}. Often more important than the price is who pays: in a rented flat the landlord, for owners the buildings insurance for the pipe and the building, contents insurance for furniture. Report the damage before major work starts.`;
    },
    faqs: (h) => [
      { q: 'What do I pay after a burst pipe in a rented flat in Düsseldorf?', a: 'Usually nothing for the pipe: under section 535 of the Civil Code the landlord must keep the flat fit for use. Your own furniture and appliances are covered by your contents insurance. Tell the landlord at once and document the damage with photos.' },
      { q: 'Do I have to use the firm the insurer sends?', a: 'Not always, but it is often simpler: many insurers have partner firms and then pay directly. Call the claims hotline before the emergency service if the situation allows. If you hire your own firm, keep the invoice and photos: the insurer will still check whether the price was reasonable before paying.' },
      { q: 'Which extra holidays apply in Düsseldorf?', a: 'In North Rhine-Westphalia, Corpus Christi and All Saints’ Day. Holiday surcharges apply on those days; choose “Sunday or public holiday” in the calculator yourself. Corpus Christi falls on a Thursday in May or June, All Saints’ Day on 1 November. On those days, ask for the total price in euros before the firm sets off.' },
    ],
    body: (h) => `<h2>Emergency prices in Düsseldorf</h2>
${grilleVille(h, 'Düsseldorf', 'top7')}
<h2>After a burst pipe: the order of steps</h2>
<ol>
<li>Main stopcock off; if water is near sockets, switch off the fuse.</li>
<li>Photos and a short video, with the time.</li>
<li>Landlord or building management; as an owner, the buildings insurer.</li>
<li>Emergency service only for the emergency seal, with the total price on the phone.</li>
<li>The actual repair on a working day, after checking with the insurer or landlord.</li>
</ol>
<h2>What the range does not include</h2>
<p>Leak detection with instruments, opening and closing walls and drying often cost more than the seal itself and are usually handled through the insurer. Our range from ${h.src('adacRohrbruch', 'the ADAC')} covers call-out, emergency seal and small repair. More on the cost question under ${h.a('notdienst-wer-zahlt', 'who pays')}.</p>`,
  },
});
