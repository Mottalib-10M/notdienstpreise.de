/**
 * Startseite beider Sprachen (Hauptseite, RECETTE §5): Titel, Vorspann, zitierbarer Block, FAQ und Text.
 * Alle Preise kommen aus lib/engine/prix.ts und params-2026.json, nie von Hand geschrieben.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { InterventionId, Horaire } from '../lib/engine/prix';
import { cellule, grilleVille } from '../lib/ville';
import { PROBLEME } from '../components/ps/PrixTool';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

/** Haupttabelle: jedes Problem × vier Zeitfenster, übriges Deutschland. */
const grille = (h: Helpers) => grilleVille(h, h.lang === 'de' ? 'Übriges Deutschland' : 'Outside the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf)', 'autre');
/** Was jede Quelle veröffentlicht, Leistung für Leistung: der Datenbestand, so wie er ist. */
const releves = (h: Helpers) => h.M.INTERVENTIONS.flatMap((id: InterventionId) =>
  h.M.publies(id).map((p) => [PROBLEME[id][h.lang], h.src(p.src as keyof typeof h.P.sources, h.P.sources[p.src as keyof typeof h.P.sources].label[h.lang].split(' — ')[0]), h.rng(p.min, p.max)]));
const urteile = (h: Helpers) => h.P.wucher.jugements.map((j) => [`${j.gericht}, ${h.date(j.datum)}`, j.az, j[h.lang]]);

const ex = (h: Helpers) => ({
  tz: h.M.estimer('tuer_zugefallen'), ta: h.M.estimer('tuer_abgeschlossen'), tzn: h.M.estimer('tuer_zugefallen', 'nachts'), tzb: h.M.estimer('tuer_zugefallen', 'tag', 'top7'),
  wc: h.M.estimer('toilette'), wcs: h.M.estimer('toilette', 'sonntag'), rb: h.M.estimer('rohrbruch'), rbn: h.M.estimer('rohrbruch', 'nachts'),
  zy: h.M.estimer('zylinder'), kr: h.M.estimer('kleinreparatur'),
});

export const HOME: Record<'de' | 'en', Home> = {
  de: {
    title: 'Notdienst Kosten 2026: Schlüsseldienst, Rohr, Klempner',
    description: 'Was kostet der Notdienst? Schlüsseldienst, Rohrreinigung und Klempner nach Uhrzeit und Stadt, mit Warnschwelle gegen Wucher. Preise mit Quelle und Datum.',
    h1: 'Notdienst-Kosten 2026: der faire Preis, vor oder nach dem Anruf',
    intro: 'Notdienst-Kosten jetzt: sagen Sie uns, was passiert ist, und Sie sehen den üblichen Preis für jetzt und den Betrag, ab dem Sie ablehnen.',
    resume: (h) => {
      const e = ex(h);
      return `Für Schlüsseldienst, Rohrreinigung und Klempner gibt es in Deutschland keine Gebührenordnung: jeder Betrieb setzt seinen Preis selbst. Veröffentlichte Preise zeigen trotzdem, was üblich ist. Eine zugefallene Tür zu öffnen kostet werktags zwischen 8 und 18 Uhr meist ${h.rng(e.tz.bas, e.tz.haut)}, Anfahrt und Mehrwertsteuer inklusive, so der ADAC; über ${h.eur(e.tz.alerte)} sollten Sie für eine zugefallene Tür werktags tagsüber ablehnen; für jetzt: Problem oben antippen. Eine abgeschlossene Tür kostet zur selben Zeit ${h.rng(e.ta.bas, e.ta.haut)}. Nachts sind ${h.rng(e.tzn.bas, e.tzn.haut)} üblich, weil Zuschläge von 50 bis 100 Prozent dazukommen. Eine verstopfte Toilette kostet werktags tagsüber ${h.rng(e.wc.bas, e.wc.haut)}, sonntags ${h.rng(e.wcs.bas, e.wcs.haut)}. Ein geplatztes Rohr provisorisch abzudichten kostet werktags tagsüber ${h.rng(e.rb.bas, e.rb.haut)}. In den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) liegt das Preisniveau laut Regionalem Preisindex etwa 11 Prozent höher. Wer Ihre Notlage ausnutzt, um ein Vielfaches zu verlangen, begeht Wucher (§ 291 Strafgesetzbuch): der Bundesgerichtshof hat 2020 entschieden, dass schon das Ausgesperrtsein eine solche Zwangslage ist.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Wie viel darf ein Schlüsseldienst für eine zugefallene Tür verlangen?', a: `Werktags zwischen 8 und 18 Uhr sind ${h.rng(e.tz.bas, e.tz.haut)} üblich, mit Anfahrt und Mehrwertsteuer; nachts, sonntags und an Feiertagen ${h.rng(e.tzn.bas, e.tzn.haut)}. Eine gesetzliche Obergrenze gibt es nicht, aber Gerichte haben Preise über dem Dreifachen des Üblichen als sittenwidrig gekippt.` },
        { q: 'Muss ich den Notdienst sofort bar bezahlen?', a: 'Nein, bar zahlen müssen Sie nur, wenn das vorher vereinbart war. Karte oder Überweisung lassen eine Spur, und nur bei Überweisung können Sie 20 Prozent der Arbeitskosten von der Steuer abziehen (§ 35a Einkommensteuergesetz). Gehen Sie nicht mit dem Handwerker zum Geldautomaten.' },
        { q: 'Was kann ich tun, wenn ich schon zu viel bezahlt habe?', a: 'Heben Sie Rechnung, Zahlungsbeleg und Fotos auf, schreiben Sie der Firma und fordern Sie den Betrag über dem üblichen Preis zurück. Die Verbraucherzentrale Ihres Landes berät dazu; bei Druck oder Drohungen zeigen Sie die Firma bei der Polizei an, denn Wucher ist eine Straftat.' },
        { q: 'Warum ist der Notdienst in Berlin oder München teurer?', a: `Der Regionale Preisindex misst in den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) ein Preisniveau, das rund 11 Prozent über dem Bundesdurchschnitt liegt. Wir rechnen diesen Aufschlag ein: in diesen Städten kostet eine zugefallene Tür werktags tagsüber eher ${h.rng(e.tzb.bas, e.tzb.haut)}. Es ist eine Schätzung, denn der Index misst alle Verbraucherpreise, nicht nur Handwerker.` },
        { q: 'Was kostet eine verstopfte Toilette im Notdienst?', a: `Werktags zwischen 8 und 18 Uhr meist ${h.rng(e.wc.bas, e.wc.haut)}, sonn- und feiertags ${h.rng(e.wcs.bas, e.wcs.haut)}, mit Anfahrt und Mehrwertsteuer. Die Quellen gehen auseinander: das Preisportal trustlocal nennt 80 bis 250 Euro, der ADAC 250 bis 300 Euro. Gibt es eine zweite Toilette, reicht oft ein Termin am nächsten Werktag ohne Zuschlag.` },
        { q: 'Was tun bei einem Rohrbruch in der Nacht?', a: `Zuerst den Hauptwasserhahn zudrehen, dann Fotos machen und Vermieter oder Versicherung informieren. Nachts genügt meist eine Notabdichtung, die werktags tagsüber ${h.rng(e.rb.bas, e.rb.haut)} und nachts ${h.rng(e.rbn.bas, e.rbn.haut)} kostet; die eigentliche Reparatur kann am Werktag ohne Zuschlag folgen.` },
        { q: 'Woran erkenne ich einen unseriösen Schlüsseldienst am Telefon?', a: 'Kein Gesamtpreis, nur „ab“-Preise oder „das sehen wir vor Ort“, kein Firmenname, eine Ortsvorwahl ohne Anschrift und der Hinweis, nur bar zu kassieren. Ein seriöser Betrieb nennt einen Gesamtpreis mit Anfahrt, Zuschlag und Mehrwertsteuer, bevor er losfährt, und stellt eine Rechnung aus.' },
      ];
    },
    body: (h) => {
      const e = ex(h), R = h.P.references;
      return `<h2>Was kostet der Notdienst? Alle Preise auf einen Blick</h2>
<p>Die Tabelle zeigt für jedes Problem den üblichen Gesamtpreis und darunter den Betrag, ab dem Sie ablehnen sollten. Sie gilt außerhalb der sieben größten Städte (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf); dort kommen rund 11 Prozent hinzu. Jede Zeile beruht auf veröffentlichten Preisen mit Datum, die Sie weiter unten finden.</p>
<details class="my-6" data-tableau><summary class="cursor-pointer font-semibold text-accent-700 underline">${h.lang === 'de' ? 'Alle Preise als Tabelle ▾' : 'All prices as a table ▾'}</summary>${grille(h)}</details>
<h2>Warum die Preise am Telefon so weit auseinandergehen</h2>
<p>Wer nachts vor der verschlossenen Tür steht, ruft die erste Nummer an, die das Handy zeigt. Genau dort werben die Anbieter, die am meisten verlangen: mit Anzeigen ganz oben, Ortsvorwahlen, die in Wahrheit zu einem Callcenter weiterleiten, und Lockpreisen wie „ab ${h.eur(R.lockpreis)}“, die laut ADAC oft nur die Anfahrt decken. Vor Ort wird dann ein Vielfaches verlangt. Die Verbraucherzentrale nennt Fälle von fast 800 Euro für eine einfache Türöffnung und Forderungen mit drei- bis vierstelligen Beträgen.</p>
<p>Seriöse Betriebe rechnen anders: eine Pauschale für den Einsatz, eine Anfahrt aus dem eigenen Ort und ein Zuschlag, den sie am Telefon in Euro nennen. Der Unterschied zwischen beiden liegt nicht im Handwerk, sondern in der Abrechnung. Deshalb zählt nur eine Zahl: der Gesamtpreis mit Anfahrt, Zuschlag und Mehrwertsteuer, genannt, bevor jemand losfährt.</p>
<h2>Zuschläge abends, nachts, sonn- und feiertags</h2>
<p>Ein Zuschlag außerhalb der normalen Arbeitszeit ist erlaubt. Der ADAC nennt 50 bis 100 Prozent auf den regulären Satz nachts und an Feiertagen als branchenüblich, die ${h.src('vzRohr', 'Verbraucherzentrale')} hält 50 Prozent für einen Einsatz um 23 Uhr für vertretbar und bis zu 100 Prozent an Sonn- und Feiertagen für noch zulässig. Wir rechnen so: abends zwischen 18 und 22 Uhr und samstags plus 50 Prozent, nachts zwischen 22 und 8 Uhr sowie sonn- und feiertags plus 50 bis plus 100 Prozent.</p>
<p>Wichtig ist, worauf der Zuschlag fällt. Er darf nur auf den Lohn und die lohnabhängigen Kosten, also Arbeitszeit und Anfahrt, aufgeschlagen werden, nicht auf Material, Fahrzeug oder Spezialgeräte. Eine Rechnung, die am Ende pauschal 50 Prozent auf alles legt, ist falsch gerechnet. Unser Rechner wendet den Zuschlag beim Schließzylinder deshalb nur auf die Arbeit an, nicht auf den Zylinder selbst.</p>
<h2>Großstadt oder übriges Deutschland</h2>
<p>Der ${h.src('iwRpi', 'Regionale Preisindex')} vergleicht die Preise aller 400 Kreise und kreisfreien Städte. Für 2024 liegt das Preisniveau in Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart und Düsseldorf rund 11 Prozent über dem Bundesdurchschnitt, in München allein knapp 24 Prozent; dünn besiedelte ländliche Kreise liegen 5 Prozent darunter. Wir schlagen in diesen sieben Städten 11 Prozent auf und rechnen überall sonst mit dem Bundesdurchschnitt. Das ist eine Schätzung: der Index misst alle Verbraucherpreise, und die Unterschiede kommen vor allem von den Mieten. Für Handwerkerpreise gibt es keine amtliche Messung nach Stadt.</p>
<h2>Ab wann ein Preis Wucher ist</h2>
<p>Wucher ist eine Straftat: wer die Zwangslage eines anderen ausnutzt, um sich einen Vermögensvorteil versprechen zu lassen, der in einem auffälligen Missverhältnis zur Leistung steht, wird nach ${h.src('stgb291', '§ 291 Strafgesetzbuch')} mit Freiheitsstrafe bis zu drei Jahren oder Geldstrafe bestraft. Zivilrechtlich ist ein solcher Vertrag nichtig (${h.src('bgb138', '§ 138 Bürgerliches Gesetzbuch')}). Der Bundesgerichtshof hat am 16. Januar 2020 (${h.src('bgh', '1 StR 113/19')}) klargestellt, dass schon das Ausgesperrtsein aus der eigenen Wohnung eine Zwangslage ist.</p>
<p>Eine feste Grenze in Euro gibt es nicht. Die Gerichte vergleichen mit dem üblichen Preis, oft anhand eines Gutachtens. Die ${h.src('vzhh', 'Verbraucherzentrale Hamburg')} sammelt solche Urteile:</p>
${h.table(h.lang === 'de' ? ['Gericht und Datum', 'Aktenzeichen', 'Entscheidung'] : ['Court and date', 'Case number', 'Decision'], urteile(h), 'Urteile zu Schlüsseldiensten, zitiert nach der Verbraucherzentrale Hamburg (Stand 25.01.2024)', ['l', 'l', 'l'])}
<p class="-mt-4 mb-6 text-sm text-navy-800">Die Beträge in den Urteilen sind alt (2004 bis 2019). Heute, für eine zugefallene Tür werktags tagsüber: ${h.rng(e.tz.bas, e.tz.haut)}, ablehnen über ${h.eur(e.tz.alerte)}.</p>
<p class="-mt-4 mb-6 text-sm text-navy-800" data-urteile>Türart und Uhrzeit nennt diese Übersicht nicht.</p>
<p>Unser Rechner zeigt deshalb „ablehnen über“: der teuerste veröffentlichte Preis plus 10 Prozent. Mehr verlangt keine Firma, die ihre Preise veröffentlicht. Für eine zugefallene Tür werktags tagsüber sind das ${h.eur(e.tz.alerte)}.</p>
<h2>Bevor Sie anrufen</h2>
<p>Ausgesperrt: Hat ein Nachbar, die Hausverwaltung oder jemand aus der Familie einen Ersatzschlüssel? Eine zugefallene Tür ist nicht abgeschlossen; ein seriöser Schlüsseldienst öffnet sie in wenigen Minuten ohne Schaden. Prüfen Sie Ihren Hausrat-Vertrag oder einen Schutzbrief: manche Tarife übernehmen den Schlüsseldienst, der Schutzbrief des ADAC zum Beispiel bis ${h.eur(R.adac_schutzbrief_max)} je Fall, aber nur, wenn Sie vorher dort anrufen.</p>
<p>Wasser: Drehen Sie zuerst den Hauptwasserhahn zu, meist im Keller oder neben dem Wasserzähler. Läuft das Wasser nur langsam ab und funktionieren Toilette oder ein anderer Abfluss noch, reicht laut ADAC oft ein Termin am nächsten Werktag, und der Zuschlag entfällt. Sofort braucht es den Notdienst, wenn Wasser überzulaufen droht, mehrere Abflüsse betroffen sind oder Abwasser zurückdrückt.</p>
<h2>Fünf Fragen am Telefon</h2>
<ol>
<li>Was kostet der Einsatz insgesamt, mit Anfahrt, Zuschlag und Mehrwertsteuer?</li>
<li>Wie heißt Ihre Firma, und wo sitzt sie? (Callcenter nennen oft keine Adresse)</li>
<li>Wie hoch ist der Zuschlag zu dieser Uhrzeit, in Euro?</li>
<li>Was kostet es zusätzlich, wenn etwas ausgetauscht werden muss?</li>
<li>Kann ich mit Karte oder per Überweisung zahlen?</li>
</ol>
<p>Ein Unternehmen, das Verbrauchern Leistungen anbietet, muss den Gesamtpreis angeben (${h.src('pangv3', '§ 3 Preisangabenverordnung')}). Wer am Telefon nur „das sehen wir vor Ort“ sagt, verschweigt genau diese Zahl. Rufen Sie dann die nächste Firma an.</p>
<h2>Bezahlen ohne Risiko</h2>
<p>Zahlen Sie nur, was vereinbart war, und nur gegen eine Rechnung mit Einzelposten: Arbeitszeit, Anfahrt, Material, Zuschlag. Bar zahlen müssen Sie laut Verbraucherzentrale nur, wenn das vorher vereinbart war. Eine Überweisung hat einen zweiten Vorteil: 20 Prozent der Arbeitskosten, höchstens ${h.eur(R.steuer_35a_max)} im Jahr, mindern Ihre Einkommensteuer, aber nur mit Rechnung und Zahlung auf das Konto des Betriebs (${h.src('estg35a', '§ 35a Einkommensteuergesetz')}). Bei Arbeiten in Haus oder Wohnung muss der Betrieb auch Privatkunden eine Rechnung ausstellen (${h.src('ustg14', '§ 14 Umsatzsteuergesetz')}).</p>
<p>Wird ein überhöhter Betrag gefordert, unterschreiben Sie höchstens „unter Vorbehalt“ und schreiben das auf die Rechnung, wie der ADAC rät. Notieren Sie Firmenname und Betrag. Droht der Handwerker, die Tür wieder zu verschließen, oder setzt er Sie unter Druck, rufen Sie die Polizei unter 110: Nötigung ist strafbar.</p>
<h2>Wer zahlt: Sie, der Vermieter oder die Versicherung?</h2>
<p>In der Mietwohnung muss der Vermieter die Wohnung in gebrauchsfähigem Zustand erhalten (${h.src('bgb535', '§ 535 Bürgerliches Gesetzbuch')}). Ein verschlissenes Schloss oder eine verstopfte Hausleitung zahlt deshalb meist er, laut ADAC auch eine Verstopfung, deren Ursache unklar ist; wer sie nachweislich verursacht hat, etwa mit Hygieneartikeln im WC, zahlt selbst. Den verlorenen Schlüssel zahlen Sie. Bei einem Rohrbruch zahlt die Wohngebäudeversicherung des Eigentümers die Reparatur, Ihre Hausratversicherung beschädigte Möbel und Geräte.</p>
<h2>Was diese Website anders macht</h2>
<p>Die ersten Suchergebnisse sind Verzeichnisse mit Telefonnummern, Plattformen, die erst Ihre Kontaktdaten wollen, und Artikel, deren Spannen sich widersprechen: für dieselbe verstopfte Toilette 80 Euro bei der einen, 300 bei der anderen Quelle. Wir sammeln die veröffentlichten Preise, nennen Quelle und Datum, rechnen Uhrzeit und Stadt ein und sagen, ab wann ein Preis über allem liegt, was veröffentlicht ist. Wir verlangen dafür keine Daten und schicken niemanden.</p>
${h.table(h.lang === 'de' ? ['Problem', 'Quelle', 'Veröffentlichter Tagespreis'] : ['Problem', 'Source', 'Published daytime price'], releves(h), 'Veröffentlichte Preise, werktags tagsüber, gelesen am 23.11.2026', ['l', 'l', 'r'])}
<p>Zwei Spannen sind von uns zusammengesetzt und als Schätzung markiert: die abgeschlossene Tür, für die der ADAC nur „ab 200 Euro“ nennt, und die kleine Klempner-Reparatur aus der Anfahrt laut ADAC plus einer Stunde. Alles Weitere erklärt die ${h.a('method', 'Methode')}.</p>`;
    },
  },
  en: {
    title: 'Emergency trades Germany 2026: locksmith, drains, plumber',
    description: 'What an emergency call-out costs in Germany: locksmith, drain cleaning and plumber by time of day and city, with a scam alert threshold. Sourced, dated prices.',
    h1: 'Emergency trade prices in Germany 2026: the fair price, before or after you call',
    intro: 'Emergency trades in Germany: tell us what has happened, and you see the usual price right now and the amount above which to refuse.',
    resume: (h) => {
      const e = ex(h);
      return `Germany has no official fee scale for locksmiths, drain cleaners or plumbers: every firm sets its own price. Published prices still show what is normal. Opening a door that has only been pulled shut usually costs ${h.rng(e.tz.bas, e.tz.haut)} on weekdays between 8 am and 6 pm, call-out and VAT included, according to the ADAC, Germany’s automobile club; above ${h.eur(e.tz.alerte)} for a door pulled shut on a weekday daytime, refuse; for right now: tap your problem above. A locked door costs ${h.rng(e.ta.bas, e.ta.haut)} at the same time. At night ${h.rng(e.tzn.bas, e.tzn.haut)} is usual, because surcharges of 50 to 100 percent apply. A blocked toilet costs ${h.rng(e.wc.bas, e.wc.haut)} on a weekday daytime and ${h.rng(e.wcs.bas, e.wcs.haut)} on a Sunday. Temporarily sealing a burst pipe costs ${h.rng(e.rb.bas, e.rb.haut)} on a weekday daytime. In the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf), the regional price index puts prices about 11 percent higher. Anyone who exploits your emergency to charge many times the usual price commits usury under section 291 of the Criminal Code: in 2020 the Federal Court of Justice ruled that simply being locked out counts as such a predicament.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How much can a German locksmith charge to open a door that slammed shut?', a: `On weekdays between 8 am and 6 pm, ${h.rng(e.tz.bas, e.tz.haut)} is usual, with call-out and VAT; at night, on Sundays and public holidays, ${h.rng(e.tzn.bas, e.tzn.haut)}. There is no legal cap, but German courts have struck down prices above three times the usual level as contrary to public policy.` },
        { q: 'Do I have to pay the emergency firm in cash on the spot?', a: 'No: you only have to pay cash if that was agreed in advance. Card or bank transfer leave a record, and only a bank transfer lets you deduct 20 percent of the labour cost from your income tax (section 35a of the Income Tax Act). Do not walk to a cash machine with the tradesperson.' },
        { q: 'What can I do if I have already overpaid?', a: 'Keep the invoice, proof of payment and photos, write to the firm and ask for the amount above the usual price back. The consumer advice centre (Verbraucherzentrale) of your federal state can help; if you were pressured or threatened, report the firm to the police, because usury is a criminal offence.' },
        { q: 'Why are call-outs dearer in Berlin or Munich?', a: `The regional price index finds a price level about 11 percent above the national average in the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf). We add that uplift: there, a door that slammed shut costs more like ${h.rng(e.tzb.bas, e.tzb.haut)} on a weekday daytime. It is an estimate, since the index covers all consumer prices, not just trades.` },
        { q: 'What does a blocked toilet cost as an emergency in Germany?', a: `On weekdays between 8 am and 6 pm usually ${h.rng(e.wc.bas, e.wc.haut)}, on Sundays and holidays ${h.rng(e.wcs.bas, e.wcs.haut)}, with call-out and VAT. The sources differ: the price portal trustlocal gives 80 to 250 euros, the ADAC 250 to 300 euros. If there is a second toilet, an appointment on the next working day without a surcharge is often enough.` },
        { q: 'What should I do about a burst pipe at night?', a: `First turn off the main stopcock, then take photos and tell the landlord or insurer. At night an emergency seal is usually enough; it costs ${h.rng(e.rb.bas, e.rb.haut)} on a weekday daytime and ${h.rng(e.rbn.bas, e.rbn.haut)} at night. The actual repair can follow on a working day without a surcharge.` },
        { q: 'How can I spot a dubious locksmith on the phone?', a: 'No total price, only “from” prices or “we’ll see on site”, no firm name, a local area code without an address, and a hint that only cash is accepted. A reputable firm states a total price with call-out, surcharge and VAT before setting off, and issues an invoice.' },
      ];
    },
    body: (h) => {
      const e = ex(h), R = h.P.references;
      return `<h2>Emergency call-out costs in Germany at a glance</h2>
<p>The table gives the usual total price for each problem and, underneath, the amount above which you should refuse. It applies outside the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf), where about 11 percent is added. Every row rests on dated published prices, listed further down.</p>
<details class="my-6" data-tableau><summary class="cursor-pointer font-semibold text-accent-700 underline">${h.lang === 'de' ? 'Alle Preise als Tabelle ▾' : 'All prices as a table ▾'}</summary>${grille(h)}</details>
<h2>Why phone quotes vary so much</h2>
<p>Locked out at night, most people call the first number their phone shows. That is exactly where the dearest firms advertise: paid ads at the top, local area codes that actually forward to a call centre, and teaser prices such as “from €${R.lockpreis}” that, according to the ADAC, often cover only the call-out. On site, a multiple is then demanded. The consumer advice centre reports cases of almost 800 euros for a simple door opening and bills running to three or four figures.</p>
<p>Reputable firms charge differently: a flat rate for the job, a call-out from their own town and a surcharge they state in euros on the phone. The difference lies not in the craft but in the billing. So only one figure matters: the total including call-out, surcharge and VAT, stated before anyone sets off.</p>
<h2>Evening, night, Sunday and holiday surcharges</h2>
<p>A surcharge outside normal working hours is allowed. The ADAC describes 50 to 100 percent on the regular rate at night and on public holidays as common in the trade; the ${h.src('vzRohr', 'consumer advice centre')} considers 50 percent reasonable for an 11 pm call-out and up to 100 percent on Sundays and public holidays still acceptable. We calculate as follows: evenings from 6 to 10 pm and Saturdays plus 50 percent; nights from 10 pm to 8 am, Sundays and public holidays plus 50 to plus 100 percent.</p>
<p>What matters is what the surcharge applies to. It may only be added to wages and wage-related costs, that is labour time and call-out, not to parts, vehicle or special equipment. A bill that adds a flat 50 percent to everything at the end is wrongly calculated. That is why our calculator applies the surcharge on a lock cylinder to the labour only, not to the cylinder itself.</p>
<h2>Big city or the rest of Germany</h2>
<p>The ${h.src('iwRpi', 'regional price index')} compares prices across all 400 German districts and independent cities. For 2024, the price level in Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart and Düsseldorf is about 11 percent above the national average, in Munich alone almost 24 percent; sparsely populated rural districts are 5 percent below. We add 11 percent in those seven cities and use the national average everywhere else. This is an estimate: the index covers all consumer prices, and the gaps come mostly from rents. There is no official city-by-city measure of trade prices.</p>
<h2>When a price becomes usury</h2>
<p>Usury is a crime: anyone who exploits another person’s predicament to obtain a financial advantage clearly out of proportion to the service faces up to three years in prison or a fine under ${h.src('stgb291', 'section 291 of the Criminal Code')}. Under civil law such a contract is void (${h.src('bgb138', 'section 138 of the Civil Code')}). On 16 January 2020 the Federal Court of Justice (${h.src('bgh', '1 StR 113/19')}) made clear that being locked out of your own home is in itself such a predicament.</p>
<p>There is no fixed limit in euros. Courts compare with the usual price, often on the basis of an expert opinion. The ${h.src('vzhh', 'Hamburg consumer advice centre')} lists such rulings:</p>
${h.table(['Court and date', 'Case number', 'Decision'], urteile(h), 'Rulings on locksmiths, as cited by the Hamburg consumer advice centre (as of 25 Jan 2024)', ['l', 'l', 'l'])}
<p class="-mt-4 mb-6 text-sm text-navy-800">The amounts in these rulings are old (2004 to 2019). Today, for a door pulled shut on a weekday daytime: ${h.rng(e.tz.bas, e.tz.haut)}, refuse above ${h.eur(e.tz.alerte)}.</p>
<p class="-mt-4 mb-6 text-sm text-navy-800" data-urteile>This overview gives neither the type of door nor the time of day.</p>
<p>Our calculator therefore shows “refuse above”: the dearest published price plus 10 percent. No firm that publishes its prices asks more. For a door pulled shut on a weekday daytime that is ${h.eur(e.tz.alerte)}.</p>
<h2>Before you call</h2>
<p>Locked out: does a neighbour, the building manager or a relative have a spare key? A door that has only been pulled shut is not locked; a reputable locksmith opens it in a few minutes without damage. Check your contents insurance or any assistance plan: some cover the locksmith, the ADAC’s home assistance plan for example up to ${h.eur(R.adac_schutzbrief_max)} per incident, but only if you call them first.</p>
<p>Water: first turn off the main stopcock, usually in the cellar or next to the water meter. If water is only draining slowly and the toilet or another drain still works, the ADAC says an appointment on the next working day is often enough, and the surcharge disappears. You need the emergency service straight away if water threatens to overflow, several drains are affected or sewage is pushing back up.</p>
<h2>Five questions on the phone</h2>
<ol>
<li>What does the job cost in total, with call-out, surcharge and VAT?</li>
<li>What is your firm called, and where is it based? (Call centres often give no address)</li>
<li>How much is the surcharge at this time of day, in euros?</li>
<li>What does it cost extra if something has to be replaced?</li>
<li>Can I pay by card or bank transfer?</li>
</ol>
<p>A business offering services to consumers must state the total price (${h.src('pangv3', 'section 3 of the Price Indication Ordinance')}). A firm that only says “we’ll see on site” is withholding exactly that figure. Call the next one.</p>
<h2>Paying safely</h2>
<p>Pay only what was agreed, and only against an itemised invoice: labour, call-out, parts, surcharge. According to the consumer advice centre you only have to pay cash if that was agreed in advance. A bank transfer has a second advantage: 20 percent of the labour cost, up to ${h.eur(R.steuer_35a_max)} a year, comes off your income tax, but only with an invoice and payment into the firm’s account (${h.src('estg35a', 'section 35a of the Income Tax Act')}). For work in a house or flat the firm must give private customers an invoice too (${h.src('ustg14', 'section 14 of the VAT Act')}).</p>
<p>If an excessive amount is demanded, sign at most “under reservation” and write that on the invoice, as the ADAC advises. Note the firm’s name and the amount. If the tradesperson threatens to lock the door again or puts you under pressure, call the police on 110: coercion is a criminal offence.</p>
<h2>Who pays: you, the landlord or the insurer?</h2>
<p>In a rented flat the landlord must keep the home fit for use (${h.src('bgb535', 'section 535 of the Civil Code')}). A worn lock or a blocked building pipe is therefore usually the landlord’s cost, according to the ADAC also a blockage whose cause is unclear; whoever demonstrably caused it, for instance with hygiene products in the toilet, pays. A lost key is yours to pay. After a burst pipe, the owner’s buildings insurance pays the repair, your contents insurance damaged furniture and appliances.</p>
<h2>What this site does differently</h2>
<p>The top search results are directories of phone numbers, platforms that want your contact details first, and articles whose ranges contradict each other: for the same blocked toilet, 80 euros in one source and 300 in another. We collect the published prices, give source and date, factor in time of day and city, and tell you when a price is above everything published. We ask you for no data and send no one.</p>
${h.table(['Problem', 'Source', 'Published daytime price'], releves(h), 'Published prices, weekdays during the day, read on 23 Nov 2026', ['l', 'l', 'r'])}
<p>Two ranges are put together by us and marked as estimates: the locked door, for which the ADAC only says “from 200 euros”, and the small plumbing repair, built from the ADAC’s call-out plus one hour. Everything else is explained in the ${h.a('method', 'method')}.</p>`;
    },
  },
};
