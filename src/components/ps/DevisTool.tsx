/**
 * Prüfliste vor dem Einsatz: was der Handwerker am Telefon oder an der Tür sagen muss, bevor er anfängt
 * (ADAC, Verbraucherzentralen, § 3 PAngV, § 14 UStG, § 35a EStG). Der Leser hakt ab → was fehlt, und was er sagt.
 */
import { useEffect, useState } from 'react';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Toggle from '../ui/Toggle';
import { mentionsManquantes, MENTIONS } from '../../lib/engine/prix';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';

type L = 'de' | 'en';
const T = <A,>(l: L, de: A, en: A) => (l === 'en' ? en : de);

export default function DevisTool({ lang: l, id = 'pruef', methodHref }: { lang: L; id?: string; methodHref?: string }) {
  const [coches, setCoches] = useState<string[]>([]);
  const [preis, setPreis] = useState<boolean | null>(null);
  useEffect(() => {
    const sp = readParams(window.location.search);
    const m = sp.get('m'); if (m !== null) setCoches(m.split('.').filter((x) => (MENTIONS as string[]).includes(x)));
    const e = sp.get('e'); if (e === '0' || e === '1') setPreis(e === '1');
  }, []);
  useEffect(() => { updateURL({ m: coches.join('.'), e: preis === null ? undefined : preis ? 1 : 0 }); }, [coches, preis]);
  const manque = mentionsManquantes(coches);
  const N = MENTIONS.length;
  const bascule = (m: string) => setCoches((c) => (c.includes(m) ? c.filter((x) => x !== m) : [...c, m]));
  const lab = (m: string) => P.devis.mentions.find((x) => x.id === m)![l];

  const form = (
    <>
      <Toggle id={`${id}-e`} label={T(l, 'Hat er Ihnen einen Gesamtpreis genannt?', 'Did they give you a total price?')} value={preis === null ? '' : preis ? '1' : '0'} onChange={(v) => setPreis(v === '1')}
        options={[{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nein', 'No') }]} className="mb-4" />
      {preis !== false && <fieldset>
        <legend className="mb-2 block text-sm font-medium text-navy-700">{T(l, 'Bevor er anfängt: haken Sie ab, was gesagt oder geschrieben wurde.', 'Before they start: tick what was said or written.')}</legend>
        <div className="space-y-2">
          {MENTIONS.map((m) => (
            <label key={m} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-navy-300 bg-white px-3 py-2 text-sm text-navy-900">
              <input type="checkbox" checked={coches.includes(m)} onChange={() => bascule(m)} className="h-5 w-5 shrink-0 accent-accent-600" />
              <span>{lab(m)}</span>
            </label>
          ))}
        </div>
      </fieldset>}
    </>
  );
  const n = N - manque.length;
  const ok = preis !== false && manque.length === 0;
  const head = preis === false
    ? T(l, 'Kein Gesamtpreis? Nicht anfangen lassen.', 'No total price? Do not let them start.')
    : ok ? T(l, 'Alles da: er kann anfangen.', 'All there: they can start.')
      : T(l, `${n} von ${N} geprüft`, `${n} of ${N} checked`);
  // Die Liste der fehlenden Punkte erst nach dem ersten Häkchen: « fehlt » × 7 beim Öffnen erschreckt.
  const rows: Array<[string, string]> = preis !== false && n > 0 ? manque.map((m) => [T(l, 'Fehlt', 'Missing'), lab(m)]) : [];
  const result = (
    <>
      <Head label={T(l, 'Ihre Prüfung', 'Your check')} value={head} sub={preis !== false && n === 0 ? T(l, 'Haken Sie nach und nach ab.', 'Tick as you go.') : undefined} />
      {preis === false && <p className="mt-2 text-base text-navy-900" data-pruef-nein>{T(l, 'Sagen Sie: „Nennen Sie mir bitte den Gesamtpreis mit Anfahrt, bevor Sie anfangen.“ Er weigert sich? Rufen Sie eine andere Firma an.', 'Tell them: “Please give me the total price with call-out before you start.” They refuse? Call another firm.')}</p>}
      <Rows rows={rows} />
      <Note>{T(l,
        'Eine Firma, die Verbrauchern Leistungen anbietet, muss den Gesamtpreis nennen (§ 3 Preisangabenverordnung). Bar zahlen müssen Sie nur, wenn das vorher vereinbart war. Mit Rechnung und Überweisung können Sie 20 % der Arbeitskosten von der Steuer abziehen (§ 35a Einkommensteuergesetz).',
        'A business offering services to consumers must state the total price (s. 3 Price Indication Ordinance). You only have to pay cash if that was agreed in advance. With an invoice and a bank transfer, you can deduct 20% of the labour cost from your income tax (s. 35a Income Tax Act).')}</Note>
      {methodHref && <p className="mt-3 text-sm"><a href={methodHref} className="font-medium text-accent-700 underline">{T(l, 'Die Regeln dahinter', 'The rules behind it')}</a></p>}
    </>
  );
  return <Shell id={id} form={form} result={result} rappel={false} />;
}
