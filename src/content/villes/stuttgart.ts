import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est, chapo } from '../../lib/ville';

export default defineGuide({
  id: 'stuttgart',
  group: 'villes',
  order: 6,
  tool: 'prix',
  outil: { defaultVille: 'stuttgart' },
  related: ['notdienst-nachts-sonntag', 'klempner-notdienst-kosten', 'muenchen', 'frankfurt'],
  sources: ['vzRohr', 'adacSchluessel', 'iwRpi', 'adacRohrbruch'],
  de: {
    slug: 'notdienst-stuttgart-preise',
    nav: 'Stuttgart',
    card: 'Nacht, Sonntag und die drei Extra-Feiertage in Baden-Württemberg: was es kostet.',
    title: 'Notdienst Stuttgart Preise 2026: nachts, sonntags, Feiertag',
    description: 'Notdienst in Stuttgart 2026: Schlüsseldienst, Rohrreinigung und Klempner nachts, sonntags und an Feiertagen in Baden-Württemberg, mit klarer Warnschwelle.',
    h1: 'Notdienst in Stuttgart: Preise 2026 für Tür, Rohr und Wasser',
    intro: (h) => chapo(h, 'Stuttgart', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), r = est(h, 'rohrbruch', 'top7', 'nachts');
      return `In Stuttgart entsteht der größte Teil der Notdienst-Rechnung oft nicht durch die Arbeit, sondern durch die Uhrzeit. Eine zugefallene Tür kostet werktags tagsüber meist ${h.rng(t.bas, t.haut)}, nachts, sonn- und feiertags aber ${h.rng(n.bas, n.haut)}, weil Zuschläge von 50 bis 100 Prozent dazukommen; ein Rohrbruch nachts ${h.rng(r.bas, r.haut)}. Baden-Württemberg hat mit Heilige Drei Könige, Fronleichnam und Allerheiligen drei Feiertage mehr als manche anderen Länder, an denen dieselben Zuschläge gelten. Stuttgart zählt zu den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf), wir rechnen die rund 11 Prozent höheren Preise nach dem Regionalen Preisindex ein. Die Verbraucherzentrale hält 50 Prozent Zuschlag um 23 Uhr für vertretbar und bis 100 Prozent an Sonn- und Feiertagen für noch zulässig, aber nur auf Arbeit und Anfahrt.`;
    },
    faqs: (h) => [
      { q: 'Welche Feiertage gelten in Baden-Württemberg zusätzlich?', a: 'Heilige Drei Könige am 6. Januar, Fronleichnam und Allerheiligen am 1. November. An diesen Tagen dürfen Betriebe Feiertagszuschläge berechnen. Der Rechner kennt nur bundesweite Feiertage: wählen Sie „Sonntag oder Feiertag“ über „Uhrzeit ändern“. Fragen Sie an diesen Tagen vor der Anfahrt nach dem Gesamtpreis in Euro.' },
      { q: 'Kann ich in Stuttgart bis Montag warten?', a: 'Bei einem tropfenden Hahn nach dem Zudrehen des Wassers oder einer langsam ablaufenden Dusche mit zweitem Bad: ja, und Sie sparen den Zuschlag. Bei Ausgesperrtsein mit Kindern oder Tieren in der Wohnung oder laufendem Wasser: nein. Im Zweifel fragen Sie am Telefon, was derselbe Einsatz am Montagmorgen kosten würde, und vergleichen.' },
      { q: 'Gilt der Nachtzuschlag auch auf das Ersatzteil?', a: 'Nein. Der Zuschlag gilt für Lohn und Anfahrt, nicht für Material. Ein neues Ventil oder ein neuer Zylinder kostet nachts nicht mehr als tagsüber. Steht auf der Rechnung nur eine Summe mit „plus 100 Prozent“, verlangen Sie eine Aufstellung und prüfen Sie, ob der Zuschlag nur auf Arbeit und Anfahrt liegt.' },
    ],
    body: (h) => `<h2>Notdienst-Preise in Stuttgart</h2>
${grilleVille(h, 'Stuttgart', 'top7')}
<h2>So rechnet sich der Zuschlag</h2>
<p>Abends ab 18 Uhr und samstags rechnen wir plus 50 Prozent, nachts ab 22 Uhr sowie sonn- und feiertags plus 50 bis plus 100 Prozent. Das entspricht den Spannen, die der ADAC und die ${h.src('vzRohr', 'Verbraucherzentrale')} nennen. Der Rechner oben zeigt die Preise für die aktuelle Stuttgarter Uhrzeit; unter „Uhrzeit ändern“ wählen Sie eine andere.</p>
<h2>Hanglage und Anfahrt</h2>
<p>Stuttgart liegt im Kessel, viele Wohnungen sind nur über Stäffele oder steile Straßen zu erreichen. Eine längere Anfahrt kann daher berechtigt sein, sollte aber im Gesamtpreis am Telefon stehen. Der ADAC hält 30 bis 80 Euro Anfahrt für üblich und warnt ab 150 Euro.</p>`,
  },
  en: {
    slug: 'emergency-trades-stuttgart-prices',
    nav: 'Stuttgart',
    card: 'Night, Sunday and Baden-Württemberg’s three extra holidays: what it costs.',
    title: 'Emergency trades Stuttgart 2026: night, Sunday, holiday',
    description: 'Emergency call-outs in Stuttgart in 2026: locksmith, drain cleaning and plumber at night, on Sundays and on Baden-Württemberg holidays, with an alert threshold.',
    h1: 'Emergency trades in Stuttgart: 2026 prices for doors, drains and pipes',
    intro: (h) => chapo(h, 'Stuttgart', 'top7'),
    resume: (h) => {
      const t = est(h, 'tuer_zugefallen', 'top7'), n = est(h, 'tuer_zugefallen', 'top7', 'nachts'), r = est(h, 'rohrbruch', 'top7', 'nachts');
      return `In Stuttgart most of an emergency bill often comes not from the work but from the time of day. A door that slammed shut usually costs ${h.rng(t.bas, t.haut)} on a weekday daytime, but ${h.rng(n.bas, n.haut)} at night, on Sundays and holidays, because surcharges of 50 to 100 percent are added; a burst pipe at night ${h.rng(r.bas, r.haut)}. Baden-Württemberg has three more public holidays than some other states, Epiphany, Corpus Christi and All Saints’ Day, on which the same surcharges apply. Stuttgart is one of the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf), so we include the roughly 11 percent higher prices measured by the regional price index. The consumer advice centre considers a 50 percent surcharge at 11 pm reasonable and up to 100 percent on Sundays and holidays still acceptable, but only on labour and call-out.`;
    },
    faqs: (h) => [
      { q: 'Which extra holidays apply in Baden-Württemberg?', a: 'Epiphany on 6 January, Corpus Christi and All Saints’ Day on 1 November. Firms may charge holiday surcharges on those days. The calculator only knows nationwide holidays: choose “Sunday or public holiday” via “change time”. On those days, ask for the total price in euros before the firm sets off.' },
      { q: 'Can I wait until Monday in Stuttgart?', a: 'For a dripping tap once the water is off, or a slow shower drain with a second bathroom: yes, and you save the surcharge. Locked out with children or pets inside, or with water running: no. If you are unsure, ask the firm on the phone what the job would cost on Monday morning and compare it with the price for now.' },
      { q: 'Does the night surcharge apply to spare parts?', a: 'No. The surcharge applies to wages and call-out, not to parts. A new valve or cylinder costs no more at night than by day. If the invoice shows one total with “plus 100 percent”, ask for an itemised list and check that the surcharge is only on labour and call-out.' },
    ],
    body: (h) => `<h2>Emergency prices in Stuttgart</h2>
${grilleVille(h, 'Stuttgart', 'top7')}
<h2>How the surcharge is calculated</h2>
<p>From 6 pm and on Saturdays we add 50 percent; from 10 pm and on Sundays and holidays, 50 to 100 percent. That matches the ranges given by the ADAC and the ${h.src('vzRohr', 'consumer advice centre')}. The calculator above shows prices for the current time in Stuttgart; choose another under “change time”.</p>
<h2>Hills and call-out</h2>
<p>Stuttgart sits in a basin, and many flats can only be reached by steep streets or public staircases (Stäffele). A longer call-out can therefore be justified, but it belongs in the total price on the phone. The ADAC considers 30 to 80 euros usual and warns from 150 euros.</p>`,
  },
});
