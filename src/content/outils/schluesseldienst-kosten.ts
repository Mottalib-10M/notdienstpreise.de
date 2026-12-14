import { defineGuide, type Helpers } from '../../lib/guide-types';
import { grilleVille } from '../../lib/ville';

const ex = (h: Helpers) => ({ z: h.M.estimer('tuer_zugefallen'), zn: h.M.estimer('tuer_zugefallen', 'nachts'), a: h.M.estimer('tuer_abgeschlossen'), an: h.M.estimer('tuer_abgeschlossen', 'nachts'), c: h.M.estimer('zylinder'), za: h.M.estimer('tuer_zugefallen', 'abends'), aa: h.M.estimer('tuer_abgeschlossen', 'abends') });

export default defineGuide({
  id: 'schluesseldienst-kosten',
  group: 'notdienst',
  order: 1,
  tool: 'prix',
  outil: { gewerk: 'schluessel' },
  related: ['notdienst-abzocke', 'pruefliste-notdienst', 'notdienst-wer-zahlt', 'berlin'],
  sources: ['adacSchluessel', 'adacSchloss', 'vzSchluessel', 'vzhh'],
  de: {
    slug: 'schluesseldienst-kosten',
    nav: 'Schlüsseldienst',
    card: 'Tür zugefallen, abgeschlossen oder Schlüssel abgebrochen: der übliche Preis jetzt.',
    title: 'Schlüsseldienst Kosten 2026: Türöffnung tags und nachts',
    description: 'Was kostet der Schlüsseldienst 2026? Türöffnung bei zugefallener oder abgeschlossener Tür, Zylinder tauschen, nachts und sonntags, mit Grenze gegen Wucher.',
    h1: 'Schlüsseldienst: was eine Türöffnung 2026 kosten darf',
    intro: (h) => { const e = ex(h); return `Schlüsseldienst-Kosten außerhalb der 7 Großstädte, Tür zugefallen: Montag bis Freitag 8–18 Uhr ${h.rng(e.z.bas, e.z.haut)}, abends und samstags ${h.rng(e.za.bas, e.za.haut)}, nachts, sonn- und feiertags ${h.rng(e.zn.bas, e.zn.haut)}. In Berlin, München & Co. rund 11 % mehr. Ihr Preis für jetzt: Problem antippen.`; },
    resume: (h) => {
      const e = ex(h);
      return `Der ADAC nennt für eine einfache Türöffnung werktags tagsüber marktübliche ${h.rng(e.z.bas, e.z.haut)}, mit Anfahrt und 15 bis 30 Minuten Arbeit; die Verbraucherzentrale Hamburg hält für eine zugefallene Tür 100 Euro tagsüber und 180 Euro nachts oder am Wochenende für gerade noch angemessen; das ist ein älterer Richtwert (Stand 2024), die heute veröffentlichten Preise liegen nachts bei ${h.rng(e.zn.bas, e.zn.haut)}. Entscheidend ist, ob die Tür nur zugefallen oder abgeschlossen ist. Eine zugefallene Tür ist nicht verriegelt: ein Fachmann öffnet sie in wenigen Minuten, meist ohne Schaden. Eine abgeschlossene Tür oder eine Sicherheitstür kostet laut ADAC ab 200 Euro; muss der Schließzylinder aufgebohrt werden, kommt ein neuer Zylinder hinzu. Nachts, sonntags und an Feiertagen fallen Zuschläge von 50 bis 100 Prozent an, so dass eine zugefallene Tür dann ${h.rng(e.zn.bas, e.zn.haut)} kostet. Ein Preis, der erst nach dem Öffnen genannt wird, ist das häufigste Zeichen für Abzocke.`;
    },
    faqs: (h) => [
      { q: 'Darf der Schlüsseldienst eine zugefallene Tür aufbohren?', a: 'Nur wenn Sie zustimmen, und meist ist es nicht nötig: eine zugefallene Tür ist nicht abgeschlossen und lässt sich in der Regel ohne Schaden öffnen. Wird Bohren angekündigt, fragen Sie nach dem Grund und nach dem Preis des neuen Zylinders, bevor Sie Ja sagen.' },
      { q: 'Was kostet ein neuer Schließzylinder mit Einbau?', a: `Laut ADAC etwa ${h.rng(h.P.interventions.zylinder.prix[0].min, h.P.interventions.zylinder.prix[0].max)}, je nach Zylinder: ein einfacher kostet als Material 15 bis 30 Euro, ein Sicherheitszylinder 80 bis 200 Euro, die Arbeit 30 bis 80 Euro plus Anfahrt. Nachts trägt nur Arbeit und Anfahrt einen Zuschlag, nicht der Zylinder.` },
      { q: 'Lohnt es sich, bis zum Morgen zu warten?', a: 'Wenn Sie anderswo schlafen können, ja: werktags ab 8 Uhr entfällt der Nachtzuschlag, oft die Hälfte des Preises oder mehr. Haben Kinder, Tiere oder ein Herd hinter der Tür Vorrang, rufen Sie sofort an, aber mit dem Gesamtpreis am Telefon.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Schlüsseldienst-Preise nach Uhrzeit</h2>
${grilleVille(h, h.lang === 'de' ? 'Außerhalb der 7 Großstädte (in Berlin, München & Co. rund 11 % mehr)' : 'Outside the 7 big cities (in Berlin, Munich & co. about 11% more)', 'autre', h.M.interventionsDe('schluessel'))}
<p>In Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart und Düsseldorf rechnen wir etwa 11 Prozent dazu; tippen Sie oben Ihr Problem an, dann können Sie Ihre Stadt wählen.</p>
<h2>Zugefallen oder abgeschlossen: der große Unterschied</h2>
<p>Zugefallen heißt: die Falle ist eingeschnappt, der Riegel aber nicht ausgefahren. Der Monteur öffnet mit einer Karte oder einem Ziehwerkzeug, die Arbeit dauert Minuten. Abgeschlossen heißt: der Riegel ist zweimal herumgeschlossen, und je nach Schloss muss der Zylinder gezogen oder aufgebohrt werden. Deshalb der Preissprung von ${h.rng(e.z.bas, e.z.haut)} auf ${h.rng(e.a.bas, e.a.haut)} tagsüber. Die obere Grenze der abgeschlossenen Tür ist unsere Schätzung: Höchstpreis des ADAC für die Öffnung plus Höchstpreis des ADAC für einen neuen Zylinder.</p>
<h2>Schlüssel dreht sich nicht oder ist abgebrochen</h2>
<p>Dreht der Schlüssel nicht mehr, versuchen Sie zuerst den Zweitschlüssel: ein abgenutzter Schlüssel greift oft nicht mehr. Ist er im Schloss abgebrochen, ziehen Sie nicht mit der Zange daran. In beiden Fällen tauscht der Fachmann meist den Zylinder, ${h.rng(e.c.bas, e.c.haut)} werktags tagsüber inklusive Material. Zylinder in der Mietwohnung verschlissen? Dann ist oft der Vermieter zuständig, sagen Sie ihm vorher Bescheid.</p>
<h2>Was der Monteur vor Ort nicht darf</h2>
<ul>
<li>Einen höheren Preis verlangen als am Telefon genannt, ohne neuen Grund.</li>
<li>Nachtzuschlag auf einen neuen Zylinder rechnen: der Zuschlag gilt nur für Arbeit und Anfahrt.</li>
<li>Auf Barzahlung bestehen, wenn sie nicht vorher vereinbart war, oder Sie zum Geldautomaten begleiten.</li>
<li>Drohen, die Tür wieder zu schließen: das ist Nötigung, rufen Sie 110.</li>
</ul>`;
    },
  },
  en: {
    slug: 'locksmith-cost-germany',
    nav: 'Locksmith',
    card: 'Door pulled shut, locked, or key broken: the usual price right now.',
    title: 'Locksmith cost Germany 2026: door opening, day and night',
    description: 'What a locksmith costs in Germany in 2026: opening a door that slammed shut or is locked, a new cylinder, night and Sunday rates, with a usury alert threshold.',
    h1: 'Locksmith in Germany: what a door opening should cost in 2026',
    intro: (h) => { const e = ex(h); return `Locksmith cost outside the 7 big cities, door pulled shut: Monday to Friday 8 am–6 pm ${h.rng(e.z.bas, e.z.haut)}, evenings and Saturdays ${h.rng(e.za.bas, e.za.haut)}, at night, on Sundays and holidays ${h.rng(e.zn.bas, e.zn.haut)}. In Berlin, Munich & co. about 11% more. Your price for right now: tap your problem.`; },
    resume: (h) => {
      const e = ex(h);
      return `The ADAC, Germany’s automobile club, gives ${h.rng(e.z.bas, e.z.haut)} as the market rate for a simple door opening on a weekday daytime, including call-out and 15 to 30 minutes of work; the Hamburg consumer advice centre considers, for a door pulled shut, 100 euros by day and 180 euros at night or at weekends just about reasonable; that is an older benchmark (as of 2024), today’s published prices at night are ${h.rng(e.zn.bas, e.zn.haut)}. What matters most is whether the door was only pulled shut or actually locked. A door that slammed shut is not bolted: a professional opens it in minutes, usually without damage. A locked door or a security door costs from 200 euros according to the ADAC; if the lock cylinder has to be drilled out, a new cylinder is added. At night, on Sundays and public holidays, surcharges of 50 to 100 percent apply, so a slammed door then costs ${h.rng(e.zn.bas, e.zn.haut)}. A price that is only named after the door is open is the most common sign of a rip-off.`;
    },
    faqs: (h) => [
      { q: 'Can the locksmith drill out a door that only slammed shut?', a: 'Only if you agree, and it is rarely needed: a door that slammed shut is not locked and can usually be opened without damage. If drilling is announced, ask why and how much the new cylinder costs before saying yes.' },
      { q: 'How much is a new lock cylinder, fitted?', a: `According to the ADAC about ${h.rng(h.P.interventions.zylinder.prix[0].min, h.P.interventions.zylinder.prix[0].max)}, depending on the cylinder: a basic one costs 15 to 30 euros in parts, a security cylinder 80 to 200 euros, labour 30 to 80 euros plus call-out. At night only the labour and call-out carry a surcharge, not the cylinder itself.` },
      { q: 'Is it worth waiting until the morning?', a: 'If you can sleep elsewhere, yes: from 8 am on a weekday the night surcharge disappears, often half the price or more. If children, pets or a cooker behind the door come first, call straight away, but get the total price on the phone.' },
    ],
    body: (h) => {
      const e = ex(h);
      return `<h2>Locksmith cost in Germany by time of day</h2>
${grilleVille(h, 'Outside the 7 big cities (in Berlin, Munich & co. about 11% more)', 'autre', h.M.interventionsDe('schluessel'))}
<p>In Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart and Düsseldorf we add about 11 percent; tap your problem above, then you can choose your city.</p>
<h2>Slammed shut or locked: the big difference</h2>
<p>Slammed shut means the latch has clicked in but the bolt is not thrown. The fitter opens it with a card or a pulling tool, and the job takes minutes. Locked means the bolt has been turned twice, and depending on the lock the cylinder has to be pulled or drilled out. Hence the jump from ${h.rng(e.z.bas, e.z.haut)} to ${h.rng(e.a.bas, e.a.haut)} by day. The top of the locked-door range is our estimate: the highest ADAC price for the opening plus the highest ADAC price for a new cylinder.</p>
<h2>Key will not turn or has broken off</h2>
<p>If the key no longer turns, try the spare first: a worn key often fails to grip. If it has broken off in the lock, do not pull at it with pliers. In both cases the professional usually replaces the cylinder, ${h.rng(e.c.bas, e.c.haut)} on a weekday daytime including parts. Worn cylinder in a rented flat? The landlord is often responsible, so tell them first.</p>
<h2>What the fitter may not do on site</h2>
<ul>
<li>Ask for more than the price given on the phone without a new reason.</li>
<li>Add the night surcharge to a new cylinder: the surcharge only applies to labour and call-out.</li>
<li>Insist on cash if that was not agreed in advance, or walk you to a cash machine.</li>
<li>Threaten to lock the door again: that is coercion, call 110.</li>
</ul>`;
    },
  },
});
