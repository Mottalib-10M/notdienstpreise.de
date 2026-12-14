import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ a: h.M.estimer('tuer_abgeschlossen'), t: h.M.estimer('tuer_zugefallen'), n: h.M.estimer('tuer_zugefallen', 'nachts') });
const urteile = (h: Helpers) => h.table(h.lang === 'de' ? ['Gericht und Datum', 'Aktenzeichen', 'Entscheidung'] : ['Court and date', 'Case number', 'Decision'], h.P.wucher.jugements.map((j) => [`${j.gericht}, ${h.date(j.datum)}`, j.az, j[h.lang]]), undefined, ['l', 'l', 'l']);

export default defineGuide({
  id: 'notdienst-abzocke',
  group: 'rechte',
  order: 1,
  tool: 'prix',
  outil: { facture: true },
  related: ['pruefliste-notdienst', 'notdienst-wer-zahlt', 'essen', 'hamburg'],
  sources: ['vzSchluessel', 'vzhh', 'bgh', 'stgb291', 'bgb138'],
  de: {
    slug: 'schluesseldienst-abzocke-was-tun',
    nav: 'Abzocke: was tun',
    card: 'Die Zeichen einer Abzocke, und was Sie vor und nach der Rechnung tun können.',
    title: 'Schlüsseldienst Abzocke 2026: Wucher erkennen, was tun',
    description: 'Abzocke durch Schlüsseldienst oder Rohrreinigung: Zeichen vor dem Einsatz, was Sie vor Ort sagen, wie Sie nach einer Wucher-Rechnung Geld zurückholen.',
    h1: 'Abzocke im Notdienst: erkennen, ablehnen, Geld zurückholen',
    raccourcis: [{ label: 'Er steht vor mir', href: '#outil' }, { label: 'Ich habe schon bezahlt', href: '#recours' }],
    intro: 'Ob Schlüsseldienst, Rohrreinigung oder Klempner: zu viel verlangt oder schon bezahlt? Die Zeichen und was Sie tun.',
    resume: (h) => {
      const e = ex(h);
      return `Eine zugefallene Tür zu öffnen kostet werktags tagsüber meist ${h.rng(e.t.bas, e.t.haut)}, nachts ${h.rng(e.n.bas, e.n.haut)}; eine abgeschlossene Tür tagsüber ${h.rng(e.a.bas, e.a.haut)}. Rechnungen von mehreren hundert Euro für dieselbe Arbeit sind kein Pech, sondern ein Geschäftsmodell: bezahlte Anzeigen ganz oben in der Suche, Telefonnummern mit Ortsvorwahl, die zu einem Callcenter führen, ein Lockpreis am Telefon und vor Ort ein Vielfaches, bar zu zahlen. Die Verbraucherzentrale berichtet von fast 800 Euro für eine einfache Türöffnung. Wer die Notlage eines anderen ausnutzt, um einen Preis in auffälligem Missverhältnis zur Leistung zu verlangen, begeht Wucher nach § 291 Strafgesetzbuch; der Vertrag ist dann nichtig (§ 138 Bürgerliches Gesetzbuch). Der Bundesgerichtshof hat 2020 bestätigt, dass Ausgesperrtsein eine Zwangslage ist. Wer schon bezahlt hat, kann den Betrag über dem üblichen Preis zurückfordern.`;
    },
    faqs: (h) => [
      { q: 'Darf der Monteur mich zum Geldautomaten begleiten?', a: 'Er darf eine vereinbarte Zahlung verlangen, aber Sie nicht unter Druck setzen. Bar müssen Sie nur zahlen, wenn das vorher vereinbart war. Bieten Sie Karte oder Überweisung gegen Rechnung an. Bei Drohungen rufen Sie die Polizei unter 110. Wer Sie unter Druck zum Automaten bringt, nutzt Ihre Lage aus; notieren Sie Kennzeichen und Firmennamen.' },
      { q: 'Kann ich eine Kartenzahlung nach einer Abzocke zurückholen?', a: 'Eine Kartenzahlung, die Sie selbst freigegeben haben, lässt sich nicht einfach zurückbuchen wie eine Lastschrift. Der Weg geht über die Firma: schriftlich zurückfordern, Verbraucherzentrale einschalten, notfalls klagen. Deshalb vor der Zahlung prüfen, nicht danach. Bei Betrug, etwa einer nicht erbrachten Leistung, sprechen Sie trotzdem mit Ihrer Bank.' },
      { q: 'Was soll ich unterschreiben, wenn der Preis zu hoch ist?', a: 'Nichts, was Sie nicht verstanden haben. Wenn Sie unterschreiben müssen, schreiben Sie „unter Vorbehalt“ dazu. Ein Auftrag, der erst nach getaner Arbeit vorgelegt wird, bindet Sie nicht an den Preis, den Sie vorher nicht kannten. Fotografieren Sie, was Sie unterschreiben.' },
    ],
    body: (h) => `<h2>Notdienst-Abzocke: die Zeichen vor dem Einsatz</h2>
<ul>
<li><strong>Kein Preis am Telefon.</strong> „Das sehen wir vor Ort“ heißt: der Preis wird festgesetzt, wenn Sie keine Wahl mehr haben.</li>
<li><strong>Ein Lockpreis.</strong> „Ab ${h.eur(h.P.references.lockpreis)}“ deckt laut ADAC oft nur die Anfahrt.</li>
<li><strong>Kein Firmenname.</strong> Wer sich nur mit „Schlüsseldienst“ meldet, ist ein Callcenter, das einen Subunternehmer schickt.</li>
<li><strong>Bohren bei einer zugefallenen Tür.</strong> Eine nicht abgeschlossene Tür lässt sich fast immer ohne Schaden öffnen.</li>
<li><strong>Nur Barzahlung.</strong> Ohne Rechnung und ohne Spur haben Sie danach nichts in der Hand.</li>
</ul>
<h2>Was Sie vor Ort sagen</h2>
<p>Tippen Sie oben auf „Er steht vor mir“ und dann seinen Preis ein. Liegt er über dem Betrag bei „ablehnen über“, sagen Sie: „Das liegt über allen veröffentlichten Preisen. Ich zahle den üblichen Preis per Karte oder Überweisung gegen Rechnung.“ Notieren Sie Namen, Kennzeichen und Firmenname. Lassen Sie sich nicht zum Geldautomaten bringen.</p>
<h2 id="recours">Schon bezahlt: so holen Sie Geld zurück</h2>
<ol>
<li><strong>Belege sichern:</strong> Rechnung, Zahlungsbeleg, Fotos der Tür oder des Abflusses, Uhrzeit, Namen.</li>
<li><strong>Vergleichen:</strong> den Betrag mit dem üblichen Preis: oben „Er steht vor mir“ antippen, dann Ihr Problem. Liegt er über dem Doppelten oder Dreifachen, haben Gerichte ähnliche Verträge für nichtig erklärt.</li>
<li><strong>Schriftlich zurückfordern:</strong> per Einschreiben an die Firma, mit Frist von zwei Wochen, den Betrag über dem üblichen Preis.</li>
<li><strong>Beraten lassen:</strong> die Verbraucherzentrale Ihres Bundeslandes kennt die Firmen und hilft mit Musterbriefen.</li>
<li><strong>Anzeige:</strong> bei Druck, Drohung oder einem Vielfachen des üblichen Preises bei der Polizei. Wucher ist eine Straftat (${h.src('stgb291', '§ 291 Strafgesetzbuch')}).</li>
</ol>
<h2>Was Gerichte entschieden haben</h2>
${urteile(h)}
<p class="-mt-4 mb-6 text-sm text-navy-800" data-urteile>Türart und Uhrzeit nennt diese Übersicht nicht.</p>
<p>Die Liste stammt von der ${h.src('vzhh', 'Verbraucherzentrale Hamburg')}. Der ${h.src('bgh', 'Bundesgerichtshof')} hat am 16. Januar 2020 in einem Strafverfahren gegen Monteure eines Schlüsseldienstes festgehalten, dass ein ausgesperrter Mensch sich in einer Zwangslage befindet. Zivilrechtlich ist ein wucherischer Vertrag nichtig (${h.src('bgb138', '§ 138 Bürgerliches Gesetzbuch')}); geschuldet ist dann höchstens der übliche Preis.</p>`,
  },
  en: {
    slug: 'locksmith-scam-germany-what-to-do',
    nav: 'Scams: what to do',
    card: 'The signs of a rip-off, and what to do before and after the bill.',
    title: 'Locksmith scam Germany 2026: spot usury and what to do',
    description: 'Rip-offs by German locksmiths and drain cleaners: warning signs before the job, what to say on site, and how to get your money back after a usurious bill.',
    h1: 'Trade scams in Germany: spot, refuse, get money back',
    raccourcis: [{ label: 'They are in front of me', href: '#outil' }, { label: 'I have already paid', href: '#recours' }],
    intro: 'Locksmith scam, drain cleaner or plumber in Germany? Overcharged or already paid: the signs and what to do.',
    resume: (h) => {
      const e = ex(h);
      return `Opening a door that slammed shut usually costs ${h.rng(e.t.bas, e.t.haut)} on a weekday daytime and ${h.rng(e.n.bas, e.n.haut)} at night; a locked door ${h.rng(e.a.bas, e.a.haut)} by day. Bills of several hundred euros for the same job are not bad luck but a business model: paid ads at the top of search results, phone numbers with a local area code that lead to a call centre, a teaser price on the phone and a multiple on site, payable in cash. The German consumer advice centre reports almost 800 euros for a simple door opening. Anyone who exploits another person’s predicament to demand a price clearly out of proportion to the service commits usury under section 291 of the Criminal Code; the contract is then void (section 138 of the Civil Code). In 2020 the Federal Court of Justice confirmed that being locked out is such a predicament. If you have already paid, you can claim back the amount above the usual price.`;
    },
    faqs: (h) => [
      { q: 'May the tradesperson walk me to a cash machine?', a: 'They may ask for an agreed payment but not pressure you. You only have to pay cash if that was agreed in advance. Offer card or bank transfer against an invoice. If threatened, call the police on 110. Anyone pressuring you to a cash machine is exploiting your situation; note the number plate and firm name.' },
      { q: 'Can I reverse a card payment after a rip-off?', a: 'A card payment you authorised yourself cannot simply be reversed like a direct debit. The route is through the firm: claim the money back in writing, involve the consumer advice centre, sue if necessary. That is why you check before paying, not after.' },
      { q: 'What should I sign if the price is too high?', a: 'Nothing you have not understood. If you must sign, add “unter Vorbehalt” (under reservation). An order form only presented after the work is done does not bind you to a price you did not know beforehand. Take a photo of what you sign.' },
    ],
    body: (h) => `<h2>Locksmith scam in Germany: warning signs before the job</h2>
<ul>
<li><strong>No price on the phone.</strong> “We’ll see on site” means the price is set once you have no choice left.</li>
<li><strong>A teaser price.</strong> “From €${h.P.references.lockpreis}” often covers only the call-out, according to the ADAC.</li>
<li><strong>No firm name.</strong> Someone answering only “locksmith” is a call centre sending a subcontractor.</li>
<li><strong>Drilling a door that only slammed shut.</strong> A door that is not locked can almost always be opened without damage.</li>
<li><strong>Cash only.</strong> Without an invoice and a payment record you have nothing in hand afterwards.</li>
</ul>
<h2>What to say on site</h2>
<p>Tap “They are in front of me” above, then type their price. If it is above the “refuse above” amount, say: “Das liegt über allen veröffentlichten Preisen. Ich zahle den üblichen Preis per Karte oder Überweisung gegen Rechnung” (that is above every published price; I will pay the usual price by card or transfer against an invoice). Note the name, number plate and firm name. Do not let yourself be taken to a cash machine.</p>
<h2 id="recours">Already paid: how to get money back</h2>
<ol>
<li><strong>Keep the evidence:</strong> invoice, proof of payment, photos of the door or drain, the time, names.</li>
<li><strong>Compare:</strong> the amount with the usual price: tap “They are in front of me” above, then your problem. At two or three times the usual price, courts have declared similar contracts void.</li>
<li><strong>Claim in writing:</strong> by registered letter to the firm, with a two-week deadline, for the amount above the usual price.</li>
<li><strong>Get advice:</strong> the consumer advice centre (Verbraucherzentrale) of your federal state knows the firms and has template letters.</li>
<li><strong>Report it:</strong> to the police in case of pressure, threats or a multiple of the usual price. Usury is a crime (${h.src('stgb291', 'section 291 of the Criminal Code')}).</li>
</ol>
<h2>What courts have decided</h2>
${urteile(h)}
<p class="-mt-4 mb-6 text-sm text-navy-800" data-urteile>This overview gives neither the type of door nor the time of day.</p>
<p>The list comes from the ${h.src('vzhh', 'Hamburg consumer advice centre')}. On 16 January 2020 the ${h.src('bgh', 'Federal Court of Justice')} held, in a criminal case against locksmith fitters, that a person locked out is in a predicament. Under civil law a usurious contract is void (${h.src('bgb138', 'section 138 of the Civil Code')}); at most the usual price is then owed.</p>`,
  },
});
