import { defineGuide, type Helpers } from '../../lib/guide-types';
import { grilleVille } from '../../lib/ville';

const ex = (h: Helpers) => ({ rb: h.M.estimer('rohrbruch'), rbn: h.M.estimer('rohrbruch', 'nachts'), rba: h.M.estimer('rohrbruch', 'abends'), kra: h.M.estimer('kleinreparatur', 'abends'), krn: h.M.estimer('kleinreparatur', 'nachts'), ru: h.M.estimer('rohr_undicht'), kr: h.M.estimer('kleinreparatur'), krs: h.M.estimer('kleinreparatur', 'sonntag') });

export default defineGuide({
  id: 'klempner-notdienst-kosten',
  group: 'notdienst',
  order: 3,
  tool: 'prix',
  outil: { gewerk: 'klempner' },
  related: ['notdienst-wer-zahlt', 'notdienst-nachts-sonntag', 'duesseldorf', 'pruefliste-notdienst'],
  sources: ['adacRohrbruch', 'adacElektriker', 'vzRohr'],
  de: {
    slug: 'klempner-notdienst-kosten',
    nav: 'Klempner',
    card: 'Rohrbruch, undichtes Rohr oder kaputter Wasserhahn: der übliche Preis jetzt.',
    title: 'Klempner Notdienst Kosten 2026: Rohrbruch und Reparatur',
    description: 'Was kostet der Klempner-Notdienst 2026? Rohrbruch, undichtes Rohr, Wasserhahn oder Spülkasten, werktags, nachts und sonntags, mit Warnschwelle und Tipps.',
    h1: 'Klempner-Notdienst: was Rohrbruch, Wasserhahn oder Spülkasten 2026 kosten dürfen',
    intro: (h) => { const e = ex(h); return `Klempner-Notdienst, Kosten außerhalb der 7 Großstädte: Wasserhahn tropft, abends und samstags meist ${h.rng(e.kra.bas, e.kra.haut)}; Rohr geplatzt teurer: Montag bis Freitag 8–18 Uhr ${h.rng(e.rb.bas, e.rb.haut)}, nachts, sonn- und feiertags ${h.rng(e.rbn.bas, e.rbn.haut)}. In Berlin, München & Co. rund 11 % mehr. Ihr Preis für jetzt: Problem antippen.`; },
    resume: (h) => {
      const e = ex(h);
      return `Bei einem Rohrbruch nennt der ADAC 200 bis 500 Euro für Anfahrt, Notabdichtung und kleine Reparatur; wir übernehmen diese Spanne für werktags tagsüber, ${h.rng(e.rb.bas, e.rb.haut)}. Nachts steigt sie auf ${h.rng(e.rbn.bas, e.rbn.haut)}. Ein undichtes oder tropfendes Rohr kostet ${h.rng(e.ru.bas, e.ru.haut)}. Für einen kaputten Wasserhahn oder Spülkasten gibt es keine veröffentlichte Notdienst-Spanne: wir setzen sie aus der vom ADAC genannten Anfahrt von 30 bis 80 Euro und einer Stunde zu 80 bis 120 Euro zusammen, ${h.rng(e.kr.bas, e.kr.haut)}, und kennzeichnen sie als Schätzung. Das Wichtigste kostet nichts: den Hauptwasserhahn zudrehen. Danach ist ein tropfender Hahn kein Notfall mehr, und ein Termin am nächsten Werktag spart den Zuschlag. Fragen Sie in jedem Fall vorher nach dem Gesamtpreis mit Anfahrt.`;
    },
    faqs: (h) => [
      { open: true, q: 'Wo finde ich den Hauptwasserhahn?', a: 'Meist im Keller oder Hausanschlussraum neben dem Wasserzähler, in Wohnungen oft hinter einer Klappe im Bad oder in der Küche. Drehen Sie ihn im Uhrzeigersinn zu. Finden Sie ihn nicht, rufen Sie den Hausmeister oder die Hausverwaltung an. Merken Sie sich die Stelle, bevor etwas passiert.' },
      { q: 'Muss die Rohrbruch-Reparatur sofort komplett erledigt werden?', a: 'Nein. Nachts genügt meist die Notabdichtung; die eigentliche Reparatur, oft mit Wand öffnen und Trocknung, kann am Werktag ohne Zuschlag folgen. Bei Schäden an der Leitung zahlt die Wohngebäudeversicherung des Eigentümers, melden Sie den Schaden dort, bevor teure Arbeiten beginnen.' },
      { q: 'Welche Anfahrt ist zu hoch?', a: `Der ADAC nennt 30 bis 80 Euro als üblich und warnt bei mehr als ${h.eur(h.P.references.adac_anfahrt_warnung)}. Eine hohe Anfahrt ist oft ein Zeichen für ein Callcenter, das eine weit entfernte Firma schickt. Fragen Sie deshalb am Telefon, wo der Betrieb sitzt und was die Anfahrt kostet.` },
    ],
    body: (h) => `<h2>Klempner-Preise nach Uhrzeit</h2>
${grilleVille(h, 'Außerhalb der 7 Großstädte (in Berlin, München & Co. rund 11 % mehr)', 'autre', h.M.interventionsDe('klempner'))}
<p>In Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart und Düsseldorf rund 11 Prozent mehr. Wasserhahn/Spülkasten: geschätzt aus ADAC-Stundensätzen plus Anfahrt.</p>
<h2>Die ersten fünf Minuten bei Wasser</h2>
<ol>
<li>Hauptwasserhahn zudrehen.</li>
<li>Ist Wasser in der Nähe von Steckdosen oder Geräten, die Sicherung für diesen Raum ausschalten.</li>
<li>Fotos machen: Leck, Wasserstand, beschädigte Möbel. Die Versicherung fragt danach.</li>
<li>Vermieter oder Hausverwaltung informieren, in der Eigentumswohnung auch die Nachbarn darunter und darüber.</li>
<li>Erst dann den Notdienst rufen, mit dem Gesamtpreis für die Notabdichtung am Telefon.</li>
</ol>
<h2>Was ein Notdienst-Klempner berechnen darf</h2>
<p>Arbeitszeit, Anfahrt, Material und den Zuschlag für Nacht oder Feiertag, aber den Zuschlag nur auf Arbeit und Anfahrt. Der ADAC nennt für eine Fachkraft 80 bis 120 Euro je Stunde. Rechnet eine Firma doppelte Stundensätze und dazu einen Nachtzuschlag, zahlt man den Zuschlag zweimal. Fragen Sie deshalb, ob der genannte Stundensatz den Zuschlag schon enthält.</p>`,
  },
  en: {
    slug: 'emergency-plumber-cost-germany',
    nav: 'Plumber',
    card: 'Burst pipe, leaking pipe or broken tap: the usual price right now.',
    title: 'Emergency plumber cost Germany 2026: burst pipe, repairs',
    description: 'What an emergency plumber costs in Germany in 2026: burst pipe, leaking pipe, broken tap or cistern, weekdays, nights and Sundays, with an alert threshold.',
    h1: 'Emergency plumber in Germany: what a burst pipe should cost in 2026',
    intro: (h) => { const e = ex(h); return `Emergency plumber cost outside the 7 big cities: dripping tap, evenings and Saturdays usually ${h.rng(e.kra.bas, e.kra.haut)}; burst pipe dearer: Monday to Friday 8 am–6 pm ${h.rng(e.rb.bas, e.rb.haut)}, at night, on Sundays and holidays ${h.rng(e.rbn.bas, e.rbn.haut)}. In Berlin, Munich & co. about 11% more. Your price for right now: tap your problem.`; },
    resume: (h) => {
      const e = ex(h);
      return `For a burst pipe the ADAC gives 200 to 500 euros for call-out, emergency sealing and a small repair; we use that range for weekday daytime, ${h.rng(e.rb.bas, e.rb.haut)}. At night it rises to ${h.rng(e.rbn.bas, e.rbn.haut)}. A leaking or dripping pipe costs ${h.rng(e.ru.bas, e.ru.haut)}. For a broken tap or cistern there is no published emergency range: we build one from the ADAC’s call-out of 30 to 80 euros plus one hour at 80 to 120 euros, ${h.rng(e.kr.bas, e.kr.haut)}, and mark it as an estimate. The most important step costs nothing: turn off the main stopcock. After that a dripping tap is no longer an emergency, and an appointment on the next working day saves the surcharge. In every case, ask for the total price with call-out first.`;
    },
    faqs: (h) => [
      { open: true, q: 'Where is the main stopcock in a German home?', a: 'Usually in the cellar or utility room next to the water meter; in flats often behind a panel in the bathroom or kitchen. Turn it clockwise to close. If you cannot find it, call the caretaker (Hausmeister) or the building management.' },
      { q: 'Does a burst pipe have to be fully repaired at once?', a: 'No. At night an emergency seal is usually enough; the actual repair, often with opening the wall and drying, can follow on a working day without a surcharge. Damage to the pipe is paid by the owner’s buildings insurance; report it there before expensive work starts.' },
      { q: 'What call-out charge is too high?', a: `The ADAC gives 30 to 80 euros as usual and warns at more than ${h.eur(h.P.references.adac_anfahrt_warnung)}. A high call-out charge is often a sign of a call centre sending a firm from far away. So ask on the phone where the firm is based and what the call-out costs.` },
    ],
    body: (h) => `<h2>Emergency plumber cost in Germany by time of day</h2>
${grilleVille(h, 'Outside the 7 big cities (in Berlin, Munich & co. about 11% more)', 'autre', h.M.interventionsDe('klempner'))}
<p>In Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart and Düsseldorf about 11 percent more. Tap/cistern: estimated from ADAC hourly rates plus call-out.</p>
<h2>The first five minutes with water</h2>
<ol>
<li>Turn off the main stopcock.</li>
<li>If water is near sockets or appliances, switch off the fuse for that room.</li>
<li>Take photos: the leak, the water level, damaged furniture. The insurer will ask.</li>
<li>Tell the landlord or building management, and in an owner-occupied flat the neighbours below and above.</li>
<li>Only then call the emergency service, with the total price for the emergency seal on the phone.</li>
</ol>
<h2>What an emergency plumber may charge</h2>
<p>Labour, call-out, parts and the night or holiday surcharge, but the surcharge only on labour and call-out. The ADAC gives 80 to 120 euros an hour for a skilled tradesperson. If a firm charges double hourly rates and a night surcharge on top, you pay the surcharge twice. So ask whether the hourly rate quoted already includes the surcharge.</p>`,
  },
});
