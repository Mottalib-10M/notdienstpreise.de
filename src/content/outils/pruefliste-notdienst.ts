import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'pruefliste-notdienst',
  group: 'rechte',
  order: 2,
  tool: 'devis',
  related: ['notdienst-abzocke', 'schluesseldienst-kosten', 'notdienst-nachts-sonntag', 'koeln'],
  sources: ['pangv3', 'ustg14', 'estg35a', 'vzSchluessel'],
  de: {
    slug: 'notdienst-pruefliste-vor-dem-einsatz',
    nav: 'Prüfliste vor dem Einsatz',
    card: 'Sieben Punkte, die vor dem Einsatz geklärt sein sollten, zum Abhaken.',
    title: 'Notdienst Prüfliste 2026: was vor dem Einsatz klar sein muss',
    description: 'Prüfliste für Schlüsseldienst, Rohrreinigung und Klempner: Gesamtpreis, Zuschlag, Firmenname, Anfahrt, Zahlung, Rechnung. Abhaken, bevor der Handwerker anfängt.',
    h1: 'Prüfliste: was vor dem Notdienst-Einsatz geklärt sein muss',
    intro: 'Notdienst-Prüfliste: haken Sie ab, was der Betrieb Ihnen gesagt hat. Fehlt etwas, sehen Sie sofort, was Sie noch fragen müssen.',
    resume: () => 'Einen schriftlichen Kostenvoranschlag schreibt das Gesetz für den Notdienst nicht vor, aber einen Preis: wer Verbrauchern Leistungen anbietet, muss nach § 3 der Preisangabenverordnung den Gesamtpreis angeben, mit Mehrwertsteuer. Im Notfall läuft das fast immer über das Telefon. Deshalb zählt, was Sie vorher erfragen: den Gesamtpreis mit Anfahrt und Zuschlag, den Namen und Sitz der Firma, was es kostet, wenn etwas ausgetauscht werden muss, und wie Sie zahlen. Bei Arbeiten in Haus oder Wohnung muss der Betrieb Ihnen eine Rechnung ausstellen, auch als Privatkunde (§ 14 Umsatzsteuergesetz). Und nur mit Rechnung und Überweisung können Sie 20 Prozent der Arbeitskosten von der Steuer abziehen (§ 35a Einkommensteuergesetz). Bar zahlen müssen Sie laut Verbraucherzentrale nur, wenn das vorher vereinbart war. Die Prüfliste oben fasst diese Punkte zusammen.',
    faqs: () => [
      { q: 'Muss der Notdienst einen schriftlichen Kostenvoranschlag machen?', a: 'Nein, das Gesetz verlangt im Notdienst keinen schriftlichen Kostenvoranschlag. Es verlangt aber, dass der Gesamtpreis angegeben wird. Lassen Sie sich den Preis am Telefon nennen und schreiben Sie ihn mit Uhrzeit und Namen auf, oder bitten Sie um eine SMS.' },
      { q: 'Muss ich vor Ort etwas unterschreiben?', a: 'Viele Firmen legen einen Auftrag zur Unterschrift vor. Lesen Sie den Preis darauf, bevor die Arbeit beginnt. Steht dort ein anderer Preis als am Telefon, unterschreiben Sie nicht und rufen eine andere Firma an. Fotografieren Sie das Formular vor und nach der Unterschrift, dann haben Sie eine Kopie dessen, was vereinbart war.' },
      { q: 'Kann ich die Notdienst-Rechnung von der Steuer absetzen?', a: 'Ja, 20 Prozent der Arbeitskosten mit Anfahrt, höchstens 1.200 Euro im Jahr für alle Handwerkerleistungen, nicht das Material. Voraussetzung: Rechnung und Zahlung auf das Konto des Betriebs, nicht bar (§ 35a Einkommensteuergesetz). Achten Sie darauf, dass Arbeit und Material auf der Rechnung getrennt stehen.' },
    ],
    body: (h) => `<h2>Die Notdienst-Prüfliste, Punkt für Punkt</h2>
<ol>
<li><strong>Gesamtpreis.</strong> Eine Zahl, mit Mehrwertsteuer, Anfahrt und Zuschlag. „Ab“-Preise und Stundensätze allein reichen nicht.</li>
<li><strong>Zuschlag in Euro.</strong> Nachts, sonn- und feiertags sind 50 bis 100 Prozent üblich, nur auf Arbeit und Anfahrt.</li>
<li><strong>Firmenname und Sitz.</strong> Eine Firma aus Ihrer Stadt hat eine kurze Anfahrt; ein Callcenter schickt, wer gerade frei ist.</li>
<li><strong>Anfahrt.</strong> Der ADAC nennt 30 bis 80 Euro als üblich und warnt ab ${h.eur(h.P.references.adac_anfahrt_warnung)}.</li>
<li><strong>Kein Bohren ohne Zustimmung.</strong> Bei einer zugefallenen Tür ist es fast nie nötig. Bei einem Abfluss: keine Kamera ohne Grund.</li>
<li><strong>Zahlung.</strong> Karte oder Überweisung. Bar nur, wenn Sie das selbst wollen.</li>
<li><strong>Rechnung.</strong> Mit Einzelposten: Arbeitszeit, Anfahrt, Material, Zuschlag, Mehrwertsteuer, Firmenname und Anschrift.</li>
</ol>
<h2>Was das Gesetz verlangt</h2>
<p>Die ${h.src('pangv3', 'Preisangabenverordnung')} verpflichtet Unternehmen, Verbrauchern den Gesamtpreis zu nennen. Nach ${h.src('ustg14', '§ 14 Umsatzsteuergesetz')} muss bei Leistungen im Zusammenhang mit einem Grundstück auch Privatkunden eine Rechnung ausgestellt werden. Die Steuerermäßigung nach ${h.src('estg35a', '§ 35a Einkommensteuergesetz')} gibt es nur bei unbarer Zahlung.</p>
<h2>Den Preis festhalten</h2>
<p>Schreiben Sie den am Telefon genannten Preis auf, mit Uhrzeit und dem Namen der Person. Wird vor Ort ein anderer Preis genannt, lesen Sie ihn vor: „Am Telefon um 22:10 Uhr hat mir Herr Müller 180 Euro gesagt.“ Wer einen Preis zugesagt hat, kann ihn ohne neuen Grund nicht erhöhen.</p>`,
  },
  en: {
    slug: 'emergency-call-out-checklist',
    nav: 'Checklist before the job',
    card: 'Seven points to settle before the job starts, to tick off.',
    title: 'Emergency call-out checklist Germany 2026: before the job',
    description: 'Checklist for German locksmiths, drain cleaners and plumbers: total price, surcharge, firm name, call-out, payment, invoice. Tick it off before work starts.',
    h1: 'Checklist: what to settle before an emergency call-out starts',
    intro: 'Emergency call-out checklist: tick off what the firm has told you. If anything is missing, you see straight away what to ask.',
    resume: () => 'German law does not require a written estimate for an emergency job, but it does require a price: under section 3 of the Price Indication Ordinance, anyone offering services to consumers must state the total price including VAT. In an emergency this almost always happens on the phone. So what counts is what you ask beforehand: the total price with call-out and surcharge, the name and location of the firm, what it costs if something has to be replaced, and how you pay. For work in a house or flat the firm must give you an invoice, even as a private customer (section 14 of the VAT Act). And only with an invoice and a bank transfer can you deduct 20 percent of the labour cost from your income tax (section 35a of the Income Tax Act). According to the consumer advice centre you only have to pay cash if that was agreed in advance.',
    faqs: () => [
      { q: 'Does a German locksmith have to give a written estimate?', a: 'No, the law does not require a written estimate for emergency work. It does require the total price to be stated. Have the price given on the phone and write it down with the time and the name, or ask for a text message.' },
      { q: 'Do I have to sign anything on site?', a: 'Many firms present an order form to sign. Read the price on it before work starts. If it shows a different price from the phone, do not sign and call another firm. Take a photo of the form before and after signing, so you have a copy of exactly what was agreed.' },
      { q: 'Can I deduct the emergency bill from my German income tax?', a: 'Yes, 20 percent of the labour cost including call-out, up to 1,200 euros a year for all trade services, not the parts. Condition: an invoice and payment into the firm’s account, not cash (section 35a of the Income Tax Act).' },
    ],
    body: (h) => `<h2>The emergency call-out checklist in detail</h2>
<ol>
<li><strong>Total price.</strong> One figure, with VAT, call-out and surcharge. “From” prices and hourly rates alone are not enough.</li>
<li><strong>Surcharge in euros.</strong> At night, on Sundays and holidays 50 to 100 percent is usual, only on labour and call-out.</li>
<li><strong>Firm name and location.</strong> A firm from your town has a short trip; a call centre sends whoever is free.</li>
<li><strong>Call-out.</strong> The ADAC gives 30 to 80 euros as usual and warns from ${h.eur(h.P.references.adac_anfahrt_warnung)}.</li>
<li><strong>No drilling without consent.</strong> For a door that slammed shut it is almost never needed. For a drain: no camera without a reason.</li>
<li><strong>Payment.</strong> Card or bank transfer. Cash only if you want it.</li>
<li><strong>Invoice.</strong> Itemised: labour, call-out, parts, surcharge, VAT, firm name and address.</li>
</ol>
<h2>What the law requires</h2>
<p>The ${h.src('pangv3', 'Price Indication Ordinance')} obliges businesses to state the total price to consumers. Under ${h.src('ustg14', 'section 14 of the VAT Act')}, an invoice must be issued even to private customers for services connected with a property. The tax reduction under ${h.src('estg35a', 'section 35a of the Income Tax Act')} only applies to non-cash payment.</p>
<h2>Recording the price</h2>
<p>Write down the price given on the phone, with the time and the person’s name. If a different price is named on site, read it out: “On the phone at 10:10 pm Mr Müller told me 180 euros.” Someone who has agreed a price cannot raise it without a new reason.</p>`,
  },
});
