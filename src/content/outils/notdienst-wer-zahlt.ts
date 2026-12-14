import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ t: h.M.estimer('tuer_zugefallen'), hl: h.M.estimer('hauptleitung'), hls: h.M.estimer('hauptleitung', 'sonntag'), zy: h.M.estimer('zylinder') });

export default defineGuide({
  id: 'notdienst-wer-zahlt',
  group: 'rechte',
  order: 3,
  tool: 'prix',
  outil: { qui: true },
  related: ['rohrreinigung-kosten', 'klempner-notdienst-kosten', 'bremen', 'pruefliste-notdienst'],
  sources: ['bgb535', 'adacRohrMfh', 'adacSchluessel', 'estg35a'],
  de: {
    slug: 'notdienst-wer-zahlt-vermieter-versicherung',
    nav: 'Wer zahlt?',
    card: 'Sie, der Vermieter, die Hausrat- oder die Wohngebäudeversicherung: wer was zahlt.',
    title: 'Notdienst 2026: wer zahlt? Vermieter, Versicherung, Mieter',
    description: 'Schlüsseldienst, Rohrreinigung, Rohrbruch: wann der Vermieter zahlt, wann Hausrat- oder Gebäudeversicherung, wann Sie selbst, und was Sie absetzen können.',
    h1: 'Wer zahlt den Notdienst: Sie, der Vermieter oder die Versicherung?',
    intro: 'Notdienst nötig: Vermieter zuerst anrufen? Wenn es geht, ja: viele Hausverwaltungen haben eine Notrufnummer. Bei Rohrbruch erst Wasser abdrehen, dann melden.',
    resume: (h) => {
      const e = ex(h);
      return `In der Mietwohnung muss der Vermieter die Wohnung in gebrauchsfähigem Zustand erhalten (§ 535 Bürgerliches Gesetzbuch). Eine verstopfte Hauptleitung (werktags ${h.rng(e.hl.bas, e.hl.haut)}, sonn- und feiertags bis ${h.eur(e.hls.haut)}) zahlt deshalb meist er, laut ADAC auch dann, wenn die Ursache keinem Mieter zuzuordnen ist; nur wer die Verstopfung nachweislich verursacht hat, zahlt selbst. Ein verschlissener Schließzylinder ist ebenfalls Sache des Vermieters. Die Türöffnung nach einem vergessenen oder verlorenen Schlüssel, ${h.rng(e.t.bas, e.t.haut)} werktags tagsüber, zahlen Sie selbst, es sei denn, Ihre Hausratversicherung oder ein Schutzbrief deckt sie. Bei einem Rohrbruch zahlt die Wohngebäudeversicherung des Eigentümers die Leitung und die Schäden am Gebäude, Ihre Hausratversicherung Ihre Möbel und Geräte. Was Sie selbst zahlen, können Sie zu 20 Prozent der Arbeitskosten von der Steuer absetzen.`;
    },
    faqs: () => [
      { q: 'Muss ich den Vermieter vor dem Notdienst anrufen?', a: 'Wenn es geht, ja: viele Hausverwaltungen haben eine Notrufnummer und feste Vertragsfirmen. Wer ohne Not selbst eine teure Firma beauftragt, obwohl der Vermieter erreichbar war, riskiert Streit über die Kosten. Bei einem Rohrbruch nachts gilt: erst Wasser abdrehen, dann melden.' },
      { q: 'Zahlt die Hausratversicherung den Schlüsseldienst?', a: 'Nur wenn Ihr Vertrag es vorsieht, oft in teureren Tarifen oder nach einem Einbruch. Schutzbriefe wie der des ADAC zahlen bis zu einem Höchstbetrag, aber meist nur, wenn Sie den Dienst über deren Hotline bestellen. Suchen Sie in Ihren Unterlagen nach „Schlüsseldienst“ oder „Schlüsselverlust“, bevor Sie es brauchen.' },
      { q: 'Wer zahlt, wenn die Toilette durch Feuchttücher verstopft ist?', a: 'Wer sie verursacht hat. Lässt sich das nachweisen, etwa weil nur Ihre Wohnung an der Leitung hängt und der Monteur Feuchttücher findet, zahlen Sie. Bei einer gemeinsamen Leitung ohne klare Ursache zahlt laut ADAC meist der Vermieter. Feuchttücher gehören deshalb in den Müll.' },
    ],
    body: (h) => `<h2>Wer zahlt den Notdienst: die Übersicht</h2>
${h.table(['Fall', 'Wer zahlt meist', 'Achtung'], [
  ['Schlüssel vergessen oder verloren', 'Sie', 'Hausrat oder Schutzbrief prüfen, vorher anrufen'],
  ['Zylinder verschlissen (Mietwohnung)', 'Vermieter', 'vorher melden'],
  ['Waschbecken oder Dusche verstopft (Mietwohnung)', 'Nur Ihr Becken verstopft? Meist zahlen Sie selbst (Ursache in Ihrer Wohnung). Vermieter zahlt meist nur, wenn das Hausrohr verstopft ist.', 'Siphon zuerst selbst prüfen'],
  ['Hauptleitung im Mehrfamilienhaus', 'Vermieter', 'sofort Hausverwaltung informieren'],
  ['Toilette verstopft (Eigentumswohnung)', 'Sie; gemeinsames Fallrohr: Gemeinschaft', 'erst Hausverwaltung fragen'],
  ['Wasserhahn/Spülkasten (Eigentumswohnung)', 'Sie', 'erst Wasser am Eckventil zudrehen'],
  ['Wasserhahn, Spülkasten oder WC (eigenes Haus)', 'Sie; Rohrbruch: Wohngebäudeversicherung', 'erst Wasser am Ventil zudrehen'],
  ['Rohr undicht (Mietwohnung)', 'Vermieter', 'Wasser abdrehen, sofort melden'],
  ['Wasserhahn tropft (Mietwohnung)', 'meist Vermieter; mit Kleinreparaturklausel (ein Satz im Mietvertrag: kleine Reparaturen zahlen Sie selbst) evtl. Sie, bis zum dort genannten Betrag', 'vorher Hausverwaltung anrufen'],
  ['Rohrbruch: Leitung und Gebäude', 'Wohngebäudeversicherung', 'Fotos, Schaden sofort melden'],
  ['Rohrbruch: Möbel und Geräte', 'Hausratversicherung', 'Belege aufheben'],
], 'Typische Zuständigkeit, Einzelfall und Vertrag gehen vor', ['l', 'l', 'l'])}
<h2>Mieter: was der Vermieter schuldet</h2>
<p>Nach ${h.src('bgb535', '§ 535 Bürgerliches Gesetzbuch')} muss der Vermieter die Mietsache während der Mietzeit in vertragsgemäßem Zustand erhalten. Das umfasst Schloss, Leitungen und Abflüsse. Ausnahmen: Schäden, die Sie verursacht haben, und Kleinreparaturen, wenn Ihr Mietvertrag eine wirksame Kleinreparaturklausel enthält. Der ${h.src('adacRohrMfh', 'ADAC')} fasst zusammen, dass bei einer Verstopfung im Mehrfamilienhaus ohne nachweisbaren Verursacher der Vermieter die Kosten trägt.</p>
<h2>Eigentümer: welche Versicherung</h2>
<p>Die Wohngebäudeversicherung deckt Leitungswasserschäden: das geplatzte Rohr, die Ortung des Lecks, das Öffnen der Wand und die Trocknung. Die Hausratversicherung deckt Ihre beweglichen Sachen. Eine Verstopfung ohne Rohrbruch ist meist bei keiner von beiden versichert.</p>
<h2>Was Sie selbst zahlen: absetzen</h2>
<p>Nach ${h.src('estg35a', '§ 35a Einkommensteuergesetz')} mindern 20 Prozent der Arbeitskosten, höchstens ${h.eur(h.P.references.steuer_35a_max)} im Jahr, Ihre Einkommensteuer. Bedingung: Rechnung und Überweisung, keine Barzahlung. Auch Mieter können das, für Arbeiten in ihrer Wohnung; für die Hauptleitung steht der Anteil meist in der Nebenkostenabrechnung.</p>
<p>Den üblichen Preis für Ihr Problem und die aktuelle Uhrzeit zeigt der Rechner oben: so wissen Sie, welcher Betrag gegenüber Vermieter oder Versicherung angemessen ist.</p>`,
  },
  en: {
    slug: 'who-pays-emergency-call-out-germany',
    nav: 'Who pays?',
    card: 'You, the landlord, contents or buildings insurance: who pays for what.',
    title: 'Emergency call-out in Germany: landlord, insurer or you?',
    description: 'Locksmith, drain cleaning, burst pipe in Germany: when the landlord pays, when contents or buildings insurance pays, when you pay, and what you can deduct.',
    h1: 'Who pays the emergency call-out: you, the landlord or the insurer?',
    intro: 'Emergency call-out in Germany: call the landlord first? If you can, yes: many building managers have an emergency number. With a burst pipe, turn off the water first, then report it.',
    resume: (h) => {
      const e = ex(h);
      return `In a rented flat in Germany the landlord must keep the home fit for use (section 535 of the Civil Code). A blocked main drain (weekdays ${h.rng(e.hl.bas, e.hl.haut)}, Sundays and holidays up to ${h.eur(e.hls.haut)}) is therefore usually the landlord’s bill, according to the ADAC also when the cause cannot be traced to one tenant; only whoever demonstrably caused the blockage pays. A worn lock cylinder is also the landlord’s matter. Opening the door after a forgotten or lost key, ${h.rng(e.t.bas, e.t.haut)} on a weekday daytime, is yours to pay, unless your contents insurance or an assistance plan covers it. After a burst pipe, the owner’s buildings insurance pays for the pipe and the damage to the building, your contents insurance for your furniture and appliances. Whatever you pay yourself, 20 percent of the labour cost can be deducted from your income tax.`;
    },
    faqs: () => [
      { q: 'Should I call the landlord before the emergency service?', a: 'If possible, yes: many building managers have an emergency number and contracted firms. If you hire an expensive firm yourself although the landlord was reachable, you risk a dispute about the cost. With a burst pipe at night: turn off the water first, then report it.' },
      { q: 'Does German contents insurance pay for the locksmith?', a: 'Only if your policy says so, often in dearer tariffs or after a burglary. Assistance plans such as the ADAC’s pay up to a maximum, but usually only if you order the service through their hotline. Check your policy documents for “Schlüsseldienst” or “Schlüsselverlust” before you need them, and save the hotline number in your phone.' },
      { q: 'Who pays if wet wipes blocked the toilet?', a: 'Whoever caused it. If that can be shown, for instance because only your flat is on that pipe and the fitter finds wet wipes, you pay. For a shared pipe with no clear cause, the ADAC says the landlord usually pays.' },
    ],
    body: (h) => `<h2>Who pays the emergency call-out in Germany</h2>
${h.table(['Case', 'Who usually pays', 'Watch out'], [
  ['Key forgotten or lost', 'You', 'check contents insurance or assistance plan, call them first'],
  ['Worn cylinder (rented flat)', 'Landlord', 'report it first'],
  ['Sink or shower blocked (rented flat)', 'Only your basin blocked? Usually you pay (the cause is in your flat). The landlord usually pays only if the building’s pipe is blocked.', 'check the trap yourself first'],
  ['Main drain in a block of flats', 'Landlord', 'tell the building management at once'],
  ['Toilet blocked (owner-occupied flat)', 'You; shared soil stack: the owners’ association', 'ask the building manager first'],
  ['Tap/cistern (owner-occupied flat)', 'You', 'turn off the water at the valve first'],
  ['Tap, cistern or toilet (own house)', 'You; burst pipe: buildings insurance', 'turn off the water at the valve first'],
  ['Leaking pipe (rented flat)', 'Landlord', 'turn off the water, report at once'],
  ['Dripping tap (rented flat)', 'usually the landlord; with a minor-repairs clause in the lease possibly you, up to the amount stated there', 'call the building manager first'],
  ['Burst pipe: pipe and building', 'Buildings insurance', 'photos, report damage at once'],
  ['Burst pipe: furniture and appliances', 'Contents insurance', 'keep receipts'],
], 'Typical responsibility; the individual case and contract come first', ['l', 'l', 'l'])}
<h2>Tenants: what the landlord owes</h2>
<p>Under ${h.src('bgb535', 'section 535 of the Civil Code')} the landlord must keep the rented property in the agreed condition during the tenancy. That includes the lock, pipes and drains. Exceptions: damage you caused, and minor repairs if your lease contains a valid minor-repairs clause (Kleinreparaturklausel). ${h.src('adacRohrMfh', 'the ADAC')} sums up that for a blockage in a block of flats with no provable cause, the landlord bears the cost.</p>
<h2>Owners: which insurance</h2>
<p>Buildings insurance covers water-pipe damage: the burst pipe, locating the leak, opening the wall and drying. Contents insurance covers your movable belongings. A blockage without a burst pipe is usually covered by neither.</p>
<h2>What you pay yourself: deduct it</h2>
<p>Under ${h.src('estg35a', 'section 35a of the Income Tax Act')}, 20 percent of the labour cost, up to ${h.eur(h.P.references.steuer_35a_max)} a year, comes off your income tax. Condition: an invoice and a bank transfer, not cash. Tenants can claim it too, for work in their flat; for the main drain the share usually appears in the service-charge statement.</p>
<p>The calculator above shows the usual price for your problem at the current time, so you know what amount is reasonable towards the landlord or insurer.</p>`,
  },
});
