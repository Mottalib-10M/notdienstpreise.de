import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'leipzig',
  group: 'villes',
  order: 8,
  tool: 'prix',
  outil: { defaultVille: 'leipzig' },
  related: ['dresden', 'schluesseldienst-kosten', 'notdienst-abzocke', 'berlin'],
  sources: ['iwRpi', 'adacSchluessel', 'vzSchluessel', 'trustlocalRohr'],
  de: {
    slug: 'schluesseldienst-leipzig-preise',
    nav: 'Leipzig',
    card: 'Bundesdurchschnitt statt Großstadtpreis: warum Leipzig günstiger rechnen sollte.',
    title: 'Schlüsseldienst Leipzig Preise 2026: was üblich ist',
    description: 'Schlüsseldienst in Leipzig 2026: Türöffnung, Rohrreinigung und Klempner tags und nachts zum Bundesdurchschnitt, Feiertage in Sachsen und Warnschwelle.',
    h1: 'Notdienst in Leipzig: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Leipzig', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), tb = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts');
      return `Leipzig ist eine der größten Städte im Osten, gehört aber nicht zu den sieben Städten, für die der Regionale Preisindex ein deutlich höheres Preisniveau misst. Wir rechnen deshalb mit den bundesweiten Preisen ohne Aufschlag: eine zugefallene Tür kostet werktags tagsüber meist ${h.rng(t.bas, t.haut)}, nachts, sonn- und feiertags ${h.rng(n.bas, n.haut)}. In Berlin oder München wären es tagsüber ${h.rng(tb.bas, tb.haut)}. Das ist wichtig, weil viele Anzeigen bundesweit dieselben Preise nennen und Callcenter Monteure aus anderen Städten schicken: ein Leipziger Angebot zum Großstadtpreis ist nicht automatisch Abzocke, aber kein Schnäppchen. Sachsen hat zwei zusätzliche Feiertage, den Reformationstag am 31. Oktober und den Buß- und Bettag im November; an beiden gelten Feiertagszuschläge. Wählen Sie dann im Rechner „Sonntag oder Feiertag“.`;
    },
    faqs: (h) => [
      { q: 'Warum gibt es in Leipzig keinen Großstadt-Aufschlag?', a: 'Weil der Regionale Preisindex den Aufschlag von rund 11 Prozent nur für die sieben größten Städte (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) misst. Leipzig liegt näher am Bundesdurchschnitt. Eine eigene Messung der Handwerkerpreise in Leipzig gibt es nicht. Liegt ein Angebot deutlich darüber, fragen Sie nach dem Grund.' },
      { q: 'Wann ist in Sachsen Buß- und Bettag?', a: 'Am Mittwoch vor dem letzten Sonntag des Kirchenjahrs, also zwischen dem 16. und 22. November. In Sachsen ist er gesetzlicher Feiertag, Betriebe dürfen Feiertagszuschläge berechnen. Der Rechner erkennt ihn nicht: wählen Sie „Sonntag oder Feiertag“. Fragen Sie an diesem Tag nach dem Gesamtpreis in Euro.' },
      { q: 'Wo bekomme ich in Leipzig Hilfe nach einer überhöhten Rechnung?', a: 'Bei der Verbraucherzentrale Sachsen, die eine Beratungsstelle in Leipzig hat. Bringen Sie Rechnung, Zahlungsbeleg und Notizen zum Telefonat mit. Bei Drohungen: Polizei. Viele Firmen zahlen, sobald die Verbraucherzentrale schreibt; eine Klage ist der letzte Schritt. Die Beratung kostet meist eine kleine Gebühr.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Leipzig</h2>
${grilleVille(h, 'Leipzig', 'autre')}
<h2>Großstadt, aber kein Großstadtpreis</h2>
<p>Der ${h.src('iwRpi', 'Regionale Preisindex')} zeigt, dass die Preisunterschiede in Deutschland vor allem von den Mieten kommen. In Leipzig liegen sie unter denen der sieben größten Städte (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf). Wir übertragen das auf den Notdienst und rechnen mit dem Bundesdurchschnitt. Ein Betrieb mit Sitz in Leipzig, der kurz anfährt, sollte in dieser Spanne liegen.</p>
<h2>Woran Sie eine Leipziger Firma erkennen</h2>
<p>An einer Anschrift in Leipzig im Impressum, einem Firmennamen am Telefon und einer kurzen Anfahrt. Die ${h.src('vzSchluessel', 'Verbraucherzentrale')} rät, die Nummer eines geprüften Betriebs vorab im Handy zu speichern, bevor man sie braucht.</p>`,
  },
  en: {
    slug: 'locksmith-leipzig-prices',
    nav: 'Leipzig',
    card: 'National average, not big-city price: why Leipzig should cost less.',
    title: 'Locksmith Leipzig prices 2026: what is usual, day and night',
    description: 'Locksmith costs in Leipzig in 2026: door opening, drain cleaning and plumber by day and night at the national average, Saxony holidays, alert threshold.',
    h1: 'Emergency trades in Leipzig: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Leipzig', 'autre'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'autre'), tb = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'autre', 'nachts');
      return `Leipzig is one of the largest cities in eastern Germany, but it is not one of the seven for which the regional price index measures a clearly higher price level. We therefore use national prices without an uplift: a door that slammed shut usually costs ${h.rng(t.bas, t.haut)} on a weekday daytime and ${h.rng(n.bas, n.haut)} at night, on Sundays and holidays. In Berlin or Munich it would be ${h.rng(tb.bas, tb.haut)} by day. This matters because many ads quote the same prices nationwide and call centres send fitters from other cities: a Leipzig quote at a big-city price is not automatically a rip-off, but it is no bargain. Saxony has two extra public holidays, Reformation Day on 31 October and the Day of Repentance and Prayer in November; holiday surcharges apply on both.`;
    },
    faqs: (h) => [
      { q: 'Why no big-city uplift in Leipzig?', a: 'Because the regional price index measures the roughly 11 percent uplift only for the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf). Leipzig is closer to the national average. There is no separate measurement of trade prices in Leipzig. If a quote is well above it, ask why.' },
      { q: 'When is the Day of Repentance and Prayer in Saxony?', a: 'On the Wednesday before the last Sunday of the church year, between 16 and 22 November. It is a public holiday in Saxony, so firms may charge holiday surcharges. The calculator does not detect it: choose “Sunday or public holiday”.' },
      { q: 'Where can I get help in Leipzig after an excessive bill?', a: 'From the Verbraucherzentrale Sachsen, which has an advice office in Leipzig. Bring the invoice, proof of payment and notes on the phone call. In case of threats: the police. Many firms pay up once the consumer centre writes to them; a lawsuit is the last step.' },
    ],
    body: (h) => `<h2>Emergency prices in Leipzig</h2>
${grilleVille(h, 'Leipzig', 'autre')}
<h2>Big city, but not a big-city price</h2>
<p>The ${h.src('iwRpi', 'regional price index')} shows that price differences in Germany come mainly from rents. In Leipzig they are below those of the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf). We carry that over to emergency trades and use the national average. A firm based in Leipzig with a short trip should be within this range.</p>
<h2>How to recognise a Leipzig firm</h2>
<p>By an address in Leipzig in the legal notice, a firm name on the phone and a short call-out. The ${h.src('vzSchluessel', 'consumer advice centre')} advises saving the number of a checked firm in your phone before you need it.</p>`,
  },
});
