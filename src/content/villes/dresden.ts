import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'dresden',
  group: 'villes',
  order: 12,
  tool: 'prix',
  outil: { defaultVille: 'dresden' },
  related: ['leipzig', 'notdienst-wer-zahlt', 'schluesseldienst-kosten', 'notdienst-nachts-sonntag'],
  sources: ['adacSchluessel', 'iwRpi', 'estg35a', 'adacSchloss'],
  de: {
    slug: 'schluesseldienst-dresden-preise',
    nav: 'Dresden',
    card: 'Ausgesperrt in Dresden: erst Versicherung oder Schutzbrief anrufen, dann den Dienst.',
    title: 'Schlüsseldienst Dresden Preise 2026: und wer ihn bezahlt',
    description: 'Schlüsseldienst in Dresden 2026: Türöffnung tags und nachts zum Bundesdurchschnitt, wann Hausrat oder Schutzbrief zahlen, was Sie von der Steuer absetzen.',
    h1: 'Notdienst in Dresden: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Dresden', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts'), R = h.P.references;
      return `Wer in Dresden vor der zugefallenen Tür steht, zahlt meist ${h.rng(t.bas, t.haut)} werktags tagsüber und ${h.rng(n.bas, n.haut)} nachts, sonn- und feiertags; Dresden liegt beim Preisniveau laut Regionalem Preisindex nicht bei den sieben teuersten Städten, wir rechnen mit bundesweiten Preisen. Oft muss man aber gar nicht selbst zahlen. Manche Hausratversicherungen und Schutzbriefe übernehmen den Schlüsseldienst, der Schutzbrief des ADAC zum Beispiel bis ${h.eur(R.adac_schutzbrief_max)} je Fall, allerdings meist nur, wenn Sie den Dienst über deren Hotline bestellen. Ein kurzer Anruf vorher kann deshalb den ganzen Betrag sparen. Was Sie selbst zahlen, mindert die Einkommensteuer: 20 Prozent der Arbeitskosten nach § 35a Einkommensteuergesetz, wenn Sie per Überweisung zahlen. Sachsen hat außerdem zwei Feiertage mehr: Reformationstag und Buß- und Bettag.`;
    },
    faqs: (h) => [
      { q: 'Wann zahlt der Schutzbrief den Schlüsseldienst?', a: `Wenn Ihr Tarif die Leistung enthält und Sie über die Hotline des Anbieters bestellen. Der ADAC nennt für seinen Schutzbrief bis ${h.eur(h.P.references.adac_schutzbrief_max)} je Fall. Wer ohne Anruf selbst eine Firma beauftragt, bekommt oft nichts erstattet. Speichern Sie die Hotline-Nummer im Handy, bevor Sie sie brauchen.` },
      { q: 'Kann ich den Schlüsseldienst von der Steuer absetzen?', a: 'Ja, 20 Prozent der Arbeitskosten mit Anfahrt, nicht das Material, wenn Sie eine Rechnung haben und per Überweisung zahlen. Barzahlung zählt nicht (§ 35a Einkommensteuergesetz). Tragen Sie den Betrag in der Steuererklärung bei den Handwerkerleistungen ein und heben Sie die Rechnung für Rückfragen des Finanzamts auf.' },
      { q: 'Lohnt sich in Dresden ein neuer Zylinder nach dem Aussperren?', a: 'Nur, wenn der Schlüssel verloren oder gestohlen ist und jemand Fremdes ihn finden könnte. Bei einer zugefallenen Tür mit dem Schlüssel innen ist ein neuer Zylinder nicht nötig. Wenn er nötig ist, lassen Sie sich den Preis des Zylinders vor dem Einbau in Euro nennen und fragen Sie, ob ein einfacher Zylinder reicht.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Dresden</h2>
${grilleVille(h, 'Dresden', 'autre')}
<h2>Wer zahlt, bevor Sie zahlen</h2>
${h.table(['Situation', 'Erster Anruf'], [['Schlüssel innen, Tür zugefallen', 'Nachbarn oder Familie mit Ersatzschlüssel, dann Schutzbrief oder Hausrat'], ['Schlüssel verloren oder gestohlen', 'Hausrat (Schlüsselverlust mitversichert?), dann Vermieter'], ['Zylinder kaputt in der Mietwohnung', 'Vermieter oder Hausverwaltung']], 'Reihenfolge der Anrufe, ohne Gewähr: es zählt Ihr Vertrag', ['l', 'l'])}
<h2>Steuer: das letzte Fünftel</h2>
<p>Nach ${h.src('estg35a', '§ 35a Einkommensteuergesetz')} mindern 20 Prozent der Arbeitskosten Ihre Einkommensteuer, bis ${h.eur(h.P.references.steuer_35a_max)} im Jahr für alle Handwerkerleistungen zusammen. Bitten Sie den Monteur um eine Rechnung, auf der Arbeitszeit und Anfahrt getrennt vom Material stehen, und überweisen Sie. Mehr zu Zylinderpreisen beim ${h.src('adacSchloss', 'ADAC')}.</p>`,
  },
  en: {
    slug: 'locksmith-dresden-prices',
    nav: 'Dresden',
    card: 'Locked out in Dresden: call your insurer or assistance plan first, then the firm.',
    title: 'Locksmith Dresden prices 2026: and who ends up paying',
    description: 'Locksmith costs in Dresden in 2026: door opening by day and night at the national average, when contents insurance or an assistance plan pays, tax relief.',
    h1: 'Emergency trades in Dresden: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Dresden', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts'), R = h.P.references;
      return `Locked out of a door that slammed shut in Dresden, you usually pay ${h.rng(t.bas, t.haut)} on a weekday daytime and ${h.rng(n.bas, n.haut)} at night, on Sundays and holidays; on regional price levels Dresden is not among the seven dearest cities, so we use national prices. Often, though, you need not pay yourself. Some contents insurance policies and assistance plans cover the locksmith, the ADAC’s plan for example up to ${h.eur(R.adac_schutzbrief_max)} per incident, but usually only if you order the service through their hotline. A short call first can therefore save the whole amount. Whatever you pay yourself reduces your income tax: 20 percent of the labour cost under section 35a of the Income Tax Act, if you pay by bank transfer. Saxony also has two extra holidays: Reformation Day and the Day of Repentance and Prayer.`;
    },
    faqs: (h) => [
      { q: 'When does an assistance plan pay for the locksmith?', a: `When your plan includes it and you order through the provider’s hotline. The ADAC gives up to ${h.eur(h.P.references.adac_schutzbrief_max)} per incident for its plan. If you hire a firm yourself without calling, you often get nothing back. Save the hotline number in your phone before you need it.` },
      { q: 'Can I deduct the locksmith from my German taxes?', a: 'Yes, 20 percent of the labour cost including call-out, not the parts, if you have an invoice and pay by bank transfer. Cash does not count (section 35a of the Income Tax Act). Enter the amount in the household services section of your tax return and keep the invoice for the tax office in case it asks.' },
      { q: 'Is a new cylinder worth it after being locked out in Dresden?', a: 'Only if the key is lost or stolen and a stranger could find it. For a door that slammed shut with the key inside, a new cylinder is not needed. If it is needed, ask the price of the cylinder in euros before fitting, and whether a standard cylinder would do.' },
    ],
    body: (h) => `<h2>Emergency prices in Dresden</h2>
${grilleVille(h, 'Dresden', 'autre')}
<h2>Who pays, before you pay</h2>
${h.table(['Situation', 'First call'], [['Key inside, door slammed shut', 'neighbours or family with a spare key, then assistance plan or contents insurer'], ['Key lost or stolen', 'contents insurer (key loss covered?), then landlord'], ['Broken cylinder in a rented flat', 'landlord or building management']], 'Order of calls, no guarantee: your contract decides', ['l', 'l'])}
<h2>Tax: the last fifth</h2>
<p>Under ${h.src('estg35a', 'section 35a of the Income Tax Act')}, 20 percent of the labour cost reduces your income tax, up to ${h.eur(h.P.references.steuer_35a_max)} a year for all trade services together. Ask the fitter for an invoice listing labour and call-out separately from parts, and pay by transfer. More on cylinder prices from ${h.src('adacSchloss', 'the ADAC')}.</p>`,
  },
});
