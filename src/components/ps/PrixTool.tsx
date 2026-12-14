/**
 * Preisrechner Notdienst: Problem × Uhrzeit × Ort, und Urteil über einen genannten Preis.
 * Motor: lib/engine/prix.ts. Lehren aus 12 Runden naiver Tests auf prixserrurier.fr:
 *  - kein Preis, bevor der Leser sein Problem angetippt hat; « Wann? » folgt seiner Uhr;
 *  - das Preisfeld direkt unter dem Preis (375 × 667 sichtbar);
 *  - EINE Handlungsliste: ohne Preis « Was jetzt? », mit Preis die Liste des Urteils, nie beide;
 *  - Quellen, Recht und Methode im eingeklappten « Mehr dazu »;
 *  - der Ort ist sichtbar gewählt; auf einer Stadtseite ist es die Zone der Stadt.
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell } from '../calc/kit';
import { estimer, juger, gewerkVon, INTERVENTIONS, type InterventionId, type Horaire, type Gewerk, type Zone } from '../../lib/engine/prix';
import { P } from '../../lib/engine/params';
import { creneau, maintenant, texteOuvre } from '../../lib/creneau';
import { villeById, nomVille } from '../../data/villes';
import { formatMoney, displayDate } from '../../lib/format';
import { readParams, updateURL } from '../../lib/url-state';

type L = 'de' | 'en';
const T = <A,>(l: L, de: A, en: A) => (l === 'en' ? en : de);
const eur = (x: number, l: L) => formatMoney(x, 0, l);
const zoneDe = (v?: string | null): Zone => (v === 'top7' || villeById(v ?? '')?.zone === 'top7' ? 'top7' : 'autre');

/** Die Probleme in den Worten des Lesers, je Leistung. */
export const PROBLEME: Record<InterventionId, { de: string; en: string; sub?: { de: string; en: string } }> = {
  tuer_zugefallen: { de: 'Tür zugefallen', en: 'Door pulled shut', sub: { de: 'Schlüssel drinnen, nicht abgeschlossen', en: 'key inside, not locked' } },
  tuer_abgeschlossen: { de: 'Tür abgeschlossen, Schlüssel weg', en: 'Door locked, key gone', sub: { de: 'verloren oder gestohlen (Schlüssel nicht im Schloss)', en: 'lost or stolen (key not in the lock)' } },
  zylinder: { de: 'Schlüssel dreht sich nicht', en: 'Key will not turn', sub: { de: 'oder ist im Schloss abgebrochen, auch wenn die Tür abgeschlossen ist', en: 'or has broken off in the lock, even if the door is locked' } },
  waschbecken: { de: 'Waschbecken oder Dusche verstopft', en: 'Sink or shower blocked', sub: { de: 'Wasser läuft nicht ab: Waschbecken, Küchenspüle oder Dusche', en: 'water will not drain: basin, kitchen sink or shower' } },
  toilette: { de: 'Toilette verstopft', en: 'Toilet blocked', sub: { de: 'Nur das WC. Kommt beim Spülen Wasser in Dusche oder Badewanne hoch? Dann „Mehrere Abflüsse“ antippen.', en: 'Only the toilet. Water coming up in the shower or bath when you flush? Then tap “Several drains”.' } },
  hauptleitung: { de: 'Mehrere Abflüsse, Wasser kommt hoch', en: 'Several drains, water coming up', sub: { de: 'Wasser kommt in Dusche oder Badewanne hoch, wenn Sie spülen: Hauptleitung', en: 'water comes up in the shower or bath when you flush: main pipe' } },
  rohrbruch: { de: 'Rohr geplatzt', en: 'Burst pipe', sub: { de: 'Wasser spritzt aus Wand, Decke oder Boden', en: 'water spraying from wall, ceiling or floor' } },
  rohr_undicht: { de: 'Rohr tropft oder ist undicht', en: 'Pipe dripping or leaking', sub: { de: 'Wasser tropft oder läuft aus Wand, Decke oder Boden', en: 'water dripping or running from wall, ceiling or floor' } },
  kleinreparatur: { de: 'Wasserhahn oder WC-Spülung läuft', en: 'Tap or toilet flush running', sub: { de: 'hört nicht auf zu laufen oder tropft', en: 'will not stop running, or dripping' } },
};
const QUAND: Record<Horaire, { de: string; en: string }> = {
  tag: { de: 'Montag bis Freitag 8–18 Uhr', en: 'Monday to Friday 8 am–6 pm' },
  abends: { de: 'abends 18–22 Uhr oder samstags', en: 'evening 6–10 pm or Saturday' },
  nachts: { de: 'nachts 22–8 Uhr', en: 'night 10 pm–8 am' },
  sonntag: { de: 'Sonntag oder Feiertag', en: 'Sunday or public holiday' },
};
const TARIF: Record<Horaire, { de: string; en: string }> = {
  tag: { de: 'Tagestarif', en: 'daytime rate' },
  abends: { de: 'Abendtarif', en: 'evening rate' },
  nachts: { de: 'Nachttarif', en: 'night rate' },
  sonntag: { de: 'Sonn- und Feiertagstarif', en: 'Sunday and holiday rate' },
};

type Txt = { de: string; en: string };
/** Was der angezeigte Preis abdeckt (Testeure plombier.fr, 2026-11-23: „was ist im Preis?“). */
const INHALT: Record<InterventionId, Txt> = {
  tuer_zugefallen: { de: 'Darin: Öffnen ohne Schaden. Kein neues Schloss.', en: 'Covers: opening without damage. No new lock.' },
  tuer_abgeschlossen: { de: 'Darin: Öffnen. Muss ein neuer Zylinder (der Teil des Schlosses, in den der Schlüssel kommt) rein, ist es der obere Teil des Preises: vorher fragen.', en: 'Covers: opening. If a new cylinder (the part of the lock the key goes into) is needed, that is the top of the price: ask first.' },
  zylinder: { de: 'Darin: neuer Zylinder (der Teil des Schlosses, in den der Schlüssel kommt) mit Einbau. Ob ein Öffnen dabei ist, sagt die Quelle nicht: fragen Sie nach dem Gesamtpreis.', en: 'Covers: new cylinder (the part of the lock the key goes into) and fitting. The source does not say whether opening is included: ask for the total price.' },
  waschbecken: { de: 'Darin: Reinigung mit Spirale.', en: 'Covers: clearing with a spiral.' },
  toilette: { de: 'Darin: Reinigung mit Saugglocke oder Spirale.', en: 'Covers: clearing with a plunger or spiral.' },
  hauptleitung: { de: 'Darin: Reinigung der Hauptleitung (das gemeinsame Rohr im Haus) mit Maschine, oft mit Kamera.', en: 'Covers: machine clearing of the main pipe (the pipe the whole building shares), often with a camera.' },
  rohrbruch: { de: 'Darin: Notabdichtung und kleine Reparatur. Nicht: Wand öffnen, Trocknung.', en: 'Covers: emergency seal and small repair. Not: opening walls, drying.' },
  rohr_undicht: { de: 'Darin: Abdichten oder ein kurzes Rohrstück. Keine neue Leitung.', en: 'Covers: sealing or a short pipe section. No new pipework.' },
  kleinreparatur: { de: 'Darin: Anfahrt und eine Stunde Arbeit. Neues Teil (z. B. Füllventil) meist extra: vorher Preis nennen lassen.', en: 'Covers: call-out and one hour of work. A new part (e.g. a fill valve) is usually extra: get the price first.' },
};
/** Was unten und oben in der Spanne steckt: nur, wo die Quellen es trennen (params-2026.json, _note). */
const SPANNE: Partial<Record<InterventionId, Txt>> = {
  tuer_abgeschlossen: { de: 'Untere Zahl: nur öffnen. Obere Zahl: öffnen und neuer Zylinder.', en: 'Low end: opening only. High end: opening and a new cylinder.' },
  zylinder: { de: 'Untere Zahl: einfacher Zylinder. Obere Zahl: Sicherheitszylinder.', en: 'Low end: basic cylinder. High end: security cylinder.' },
  toilette: { de: 'Untere Zahl: Saugglocke oder Spirale am Becken. Obere Zahl: Reinigung mit Maschine.', en: 'Low end: plunger or spiral at the bowl. High end: machine clearing.' },
  hauptleitung: { de: 'Im ganzen Preisbereich: Kamera und Hochdruckreinigung; der Preis hängt vom Aufwand ab.', en: 'The whole range: camera and high-pressure clearing; the price depends on the work involved.' },
  kleinreparatur: { de: 'Untere Zahl: günstige Anfahrt und Stunde. Obere Zahl: teure Anfahrt und Stunde.', en: 'Low end: cheap call-out and hour. High end: dear call-out and hour.' },
};
/** Austausch möglich: 'zylinder' = Materialspanne veröffentlicht; 'angebot' = keine Spanne, schriftliches Angebot verlangen. */
const TAUSCH: Partial<Record<InterventionId, 'zylinder' | 'angebot'>> = { tuer_abgeschlossen: 'zylinder', zylinder: 'zylinder', rohrbruch: 'angebot', rohr_undicht: 'angebot', kleinreparatur: 'angebot' };
/** Sofort tun; wann Warten vernünftig ist (abends, nachts, am Wochenende); wer zahlt, gleich wie die Seite „Wer zahlt?“. */
const W_TUER: Txt = { de: 'Können Sie anderswo schlafen und ist nichts Dringendes hinter der Tür (Kinder, Tiere, Herd)? Dann kann es warten.', en: 'Can you sleep somewhere else and is nothing urgent behind the door (children, pets, cooker)? Then it can wait.' };
const W_KL: Txt = { de: 'Wasser abgedreht und nichts läuft nach? Dann reicht meist ein Termin am nächsten Werktag, ohne Zuschlag.', en: 'Water turned off and nothing still leaking? Then an appointment on the next working day is usually enough, with no surcharge.' };
const SPARE: Txt = { de: 'Ersatzschlüssel bei Nachbarn, Familie oder Hausverwaltung?', en: 'Spare key with neighbours, family or the building manager?' };
const CONSEIL: Record<InterventionId, { sofort: Txt; warten?: Txt; wer: Txt }> = {
  tuer_zugefallen: { sofort: { de: 'Vorher: Zweitschlüssel bei Nachbar oder Hausverwaltung? Schutzbrief oder Hausrat? Erst dort anrufen.', en: 'First: spare key with a neighbour or the building manager? Assistance plan or contents insurance? Call them first.' }, warten: W_TUER,
    wer: { de: 'Mieter wie Eigentümer zahlen selbst. Manche Hausrat-Verträge und Schutzbriefe zahlen, wenn Sie vorher deren Hotline anrufen.', en: 'Tenants and owners pay themselves. Some contents policies and assistance plans pay if you call their hotline first.' } },
  tuer_abgeschlossen: { sofort: SPARE, warten: W_TUER,
    wer: { de: 'Meist Sie. Aber zuerst: Hausrat oder Schutzbrief (z. B. ADAC) können zahlen, nur wenn Sie dort anrufen, bevor der Monteur kommt. Mieter: dem Vermieter Bescheid geben, wenn der Zylinder getauscht wird.', en: 'Usually you. But first: contents insurance or an assistance plan (e.g. ADAC) may pay, only if you call them before the locksmith comes. Tenants: tell the landlord if the cylinder is replaced.' } },
  zylinder: { sofort: { de: 'Zweitschlüssel probieren. Einen abgebrochenen Schlüssel nicht mit der Zange ziehen.', en: 'Try the spare key. Do not pull a broken key out with pliers.' },
    warten: { de: 'Kommen Sie noch hinein und schließt die Tür? Dann kann der Tausch bis zum nächsten Werktag warten.', en: 'Can you still get in and does the door lock? Then the replacement can wait until the next working day.' },
    wer: { de: 'Mieter? Zylinder verschlissen = oft Vermieter: Notruf der Hausverwaltung. Eigentümer: Sie. Prüfen Sie vorher Hausrat oder Schutzbrief.', en: 'Tenant? A worn cylinder = often the landlord: call the building manager’s emergency line. Owners: you. Check your contents insurance or assistance plan first.' } },
  waschbecken: { sofort: { de: 'Pümpel (Saugglocke) versuchen oder Siphon (das gebogene Rohr unter dem Becken) abschrauben, Eimer darunter.', en: 'Try a plunger or unscrew the trap (the bent pipe under the basin), bucket underneath.' },
    warten: { de: 'Dusche und WC gehen? Dann kann es warten.', en: 'Shower and toilet work? Then it can wait.' },
    wer: { de: 'Meist Sie: ein einzelnes Becken ist fast immer in Ihrer Wohnung verstopft (Haare, Seife). Vermieter zahlt, wenn das Rohr im Haus schuld ist.', en: 'Usually you: a single basin is almost always blocked inside your flat (hair, soap). The landlord pays if the building’s pipe is to blame.' } },
  toilette: { sofort: { de: 'Nicht mehrfach spülen, solange das Wasser steht.', en: 'Do not keep flushing while the water is standing.' },
    warten: { de: 'Einziges WC? Dann ist jetzt anrufen normal. Sonst: Pümpel versuchen und warten.', en: 'Only one toilet? Then calling now is normal. Otherwise: try a plunger and wait.' },
    wer: { de: 'Selbst verursacht (etwa Feuchttücher): Sie. Ursache im Hausrohr oder unklar (Mietwohnung): meist Vermieter, vorher Hausverwaltung anrufen. Eigentümer: Sie.', en: 'Caused by you (wet wipes, say): you. Cause in the building’s pipe or unclear (rented flat): usually the landlord, call the building manager first. Owners: you.' } },
  hauptleitung: { sofort: { de: 'Kein Wasser mehr ablaufen lassen.', en: 'Stop all water use.' },
    wer: { de: 'Mehrere Abflüsse = oft die Hauptleitung (das gemeinsame Rohr im Haus): nicht Ihre Sache allein.', en: 'Several drains = often the main pipe (the pipe the whole building shares): not yours alone.' } },
  rohrbruch: { sofort: { de: 'Hauptwasserhahn zudrehen. Ist Wasser nahe an Steckdosen, die Sicherung ausschalten.', en: 'Turn off the main stopcock. If water is near sockets, switch off the fuse.' }, warten: W_KL,
    wer: { de: 'Ihre Möbel: Hausratversicherung.', en: 'Your furniture: contents insurance.' } },
  rohr_undicht: { sofort: { de: 'Eckventil (unter dem Waschbecken; beim WC hinter oder neben der Toilette an der Wand) oder Hauptwasserhahn zudrehen, Eimer darunter stellen.', en: 'Close the isolation valve (under the basin; for the toilet, behind or next to it on the wall) or the main stopcock, put a bucket underneath.' }, warten: W_KL,
    wer: { de: 'Ihre Möbel: Hausratversicherung.', en: 'Your furniture: contents insurance.' } },
  kleinreparatur: { sofort: { de: 'Eckventil (unter dem Waschbecken; beim WC hinter oder neben der Toilette an der Wand) oder Hauptwasserhahn zudrehen. Einzige Toilette? Ventil zu, zum Spülen einen Eimer Wasser nachgießen.', en: 'Close the isolation valve (under the basin; for the toilet, behind or next to it on the wall) or the main stopcock. Only one toilet? Valve closed, pour in a bucket of water to flush.' },
    warten: { de: 'Wasser am Eckventil zu und der Rest geht? Dann reicht meist der nächste Werktag.', en: 'Water off at the valve and everything else works? Then the next working day is usually fine.' },
    wer: { de: 'Ausnahme Mietwohnung: Kleinreparaturklausel (ein Satz im Mietvertrag: kleine Reparaturen zahlen Sie selbst, bis zu einem dort genannten Betrag). Wasserhahn/Spülkasten (Eigentumswohnung): Sie.', en: 'Exception for rented flats: a minor-repairs clause (you pay small repairs yourself, up to an amount stated in the lease). Tap/cistern (owner-occupied flat): you.' } },
};
/** Hauseigentümer bei Rohrschäden; „heute nur abdichten“ (Automobilclub: provisorische Abdichtung getrennt von der Reparatur genannt). */
const HAUSEIG: Txt = { de: 'Eigenes Haus: Rohrbruch zahlt meist Ihre Wohngebäudeversicherung. Fotos machen, Schaden heute melden.', en: 'Own house: a burst pipe is usually paid by your buildings insurance. Take photos, report the damage today.' };
const ABDICHTEN: Txt = { de: 'Fragen Sie: „Nur Notabdichtung oder fertige Reparatur?“ Oft reicht heute die Notabdichtung. Die Reparatur kann warten: schriftliches Angebot, zweite Firma fragen.', en: 'Ask: “Just an emergency seal, or the full repair?” Today the emergency seal is often enough. The repair can wait: written quote, ask a second firm.' };
const ZUERST: Txt = { de: 'Zuerst: das kleine Ventil unter dem Becken zudrehen (Eckventil). Hilft das nicht: Hauptwasserhahn (Keller am Wasserzähler oder Klappe in Bad/Küche).', en: 'First: close the small valve under the basin (isolation valve). If that does not help: the main stopcock (cellar by the water meter, or a hatch in the bathroom or kitchen).' };
const EIGENTUM: Txt = { de: 'Eigentumswohnung: die Hauptleitung (das gemeinsame Rohr im Haus) gehört meist allen Eigentümern; erst Hausverwaltung anrufen.', en: 'Owner-occupied flat: the main pipe (the pipe the whole building shares) usually belongs to all owners; call the building manager first.' };
const RUBRIK: Record<Gewerk, Txt> = { schluessel: { de: 'Schlüsseldienst', en: 'Locksmith' }, rohr: { de: 'Abfluss verstopft (Rohrreinigung)', en: 'Drain blocked (drain cleaning)' }, klempner: { de: 'Wasserhahn, WC oder Rohr (Klempner)', en: 'Tap, toilet or pipe (plumber)' } };
/** Probleme, bei denen in der Mietwohnung meist der Vermieter zahlt: Hinweis direkt unter dem Urteil (Testeure Runde 9). */
// Nur wo der Vermieter wirklich meist zahlt (Wasserhahn, Leitung, Hausrohr); nicht bei einem einzelnen verstopften Becken oder WC.
const MIETER: InterventionId[] = ['kleinreparatur', 'rohrbruch', 'rohr_undicht', 'hauptleitung'];
const SUCHE: Record<Gewerk, Txt> = { schluessel: { de: 'Schlüsseldienst', en: 'Schlüsseldienst (locksmith)' }, rohr: { de: 'Rohrreinigung', en: 'Rohrreinigung (drain cleaning)' }, klempner: { de: 'Klempner Notdienst', en: 'Klempner Notdienst (plumber)' } };

interface Props {
  lang: L; id?: string; methodHref?: string;
  /** Rechte nach einer zu hohen Rechnung (Seite Abzocke, Anker #recours). */
  recoursHref?: string;
  /** Startseite: zwei Notfall-Links unter den Knöpfen. */
  urgence?: boolean;
  /** Nur die Probleme eines Gewerks zeigen (Seiten Schlüsseldienst, Rohrreinigung, Klempner). */
  gewerk?: Gewerk;
  defaultIntervention?: InterventionId;
  defaultHoraire?: Horaire;
  /** Stadt (src/data/villes.ts) oder 'top7' / 'autre'. */
  defaultVille?: string;
  defaultPrix?: number;
  /** Seite Abzocke: der Betrag kann auch der einer schon bezahlten Rechnung sein. */
  facture?: boolean;
  /** Seite „Wer zahlt?“: wer meist zahlt, direkt in der Karte. */
  qui?: boolean;
}

export default function PrixTool({ lang: l, id = 'prix', methodHref, recoursHref, urgence = false, gewerk, defaultIntervention, defaultHoraire, defaultVille, defaultPrix = 0, facture = false, qui = false }: Props) {
  const [inter, setInter] = useState<InterventionId | null>(defaultIntervention ?? null);
  const [horaire, setHoraire] = useState<Horaire>(defaultHoraire ?? 'tag');
  const [auto, setAuto] = useState<string | null>(null);
  const [jetzt, setJetzt] = useState<Date | null>(null);
  // Uhrzeit von Hand gewählt: kein echter Wochentag bekannt, also « Werktags ».
  /** Wochenende/Feiertag: was das Warten spart und was es kostet (Testeure Runde 9). */
  const attendre = (k: InterventionId, o: { jour: string; nuits: number }, e: { bas: number; haut: number }, t0: { bas: number; haut: number }) => {
    const spar = eur(Math.max(0, Math.round((e.bas + e.haut - t0.bas - t0.haut) / 2 / 5) * 5), l);
    const tuer = k === 'tuer_zugefallen' || k === 'tuer_abgeschlossen';
    const ohne = { zylinder: T(l, 'mit dem klemmenden Schloss', 'with the sticking lock'), waschbecken: T(l, 'ohne dieses Becken', 'without that basin'), toilette: T(l, 'ohne WC', 'without a toilet') }[k as 'zylinder'] ?? T(l, 'ohne Wasser an dieser Stelle', 'without water at that point');
    return tuer
      ? T(l, `Bis ${o.jour} warten spart meist ${spar}, heißt aber ${o.nuits} ${o.nuits === 1 ? 'Nacht' : 'Nächte'} woanders schlafen.`, `Waiting until ${o.jour} usually saves ${spar}, but means ${o.nuits} ${o.nuits === 1 ? 'night' : 'nights'} sleeping elsewhere.`)
      : T(l, `Bis ${o.jour} warten spart meist ${spar}, heißt aber bis ${o.jour} ${ohne}.`, `Waiting until ${o.jour} usually saves ${spar}, but means ${ohne} until ${o.jour}.`);
  };
  const ouvreTxt = () => (auto && jetzt ? texteOuvre(jetzt, l) : { label: T(l, 'Werktags', 'On a weekday'), samedi: '', long: false, nuits: 0, jour: '' });
  const [zone, setZone] = useState<Zone>(zoneDe(defaultVille));
  const [prix, setPrix] = useState(defaultPrix);
  const [voirQuand, setVoirQuand] = useState(false);
  useEffect(() => {
    const sp = readParams(window.location.search);
    const i = sp.get('i');
    if (i && (INTERVENTIONS as string[]).includes(i)) setInter(i as InterventionId);
    const h = sp.get('h');
    if (h && h in P.horaires.creneaux) setHoraire(h as Horaire);
    else if (!defaultHoraire) { const now = new Date(); setHoraire(creneau(now)); setAuto(maintenant(now, l)); setJetzt(now); }
    const v = sp.get('v'); if (v) setZone(zoneDe(v));
    const p = Number(sp.get('p')); if (p > 0) setPrix(Math.min(p, 10000));
  }, []);
  useEffect(() => { updateURL({ i: inter ?? undefined, h: auto ? undefined : horaire, v: zone, p: prix || undefined }); }, [inter, horaire, auto, zone, prix]);

  const ville = villeById(defaultVille ?? '');
  const OU = ville && ville.zone === zone ? `${nomVille(ville, l)}${zone === 'top7' ? T(l, ' (Großstadt)', ' (big city)') : ''}` : zone === 'top7' ? T(l, 'Großstadt', 'big city') : T(l, 'übriges Deutschland', 'rest of Germany');
  const quoi = inter ? PROBLEME[inter][l].toLowerCase() : '';

  /** Nach einer Wahl: Preis und Preisfeld auf einen Bildschirm holen. */
  /** Nach einer Wahl oder einem Preis: der Kopf der Karte (Problem · Zeit · Ort, Preis) oben im Bild (Testeure, Runde 4). */
  const montrer = () => setTimeout(() => {
    const carte = document.getElementById(`${id}-carte`);
    if (carte && Math.abs(carte.getBoundingClientRect().top - 96) > 40) carte.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, 50);


  // Wasser, das läuft, vor dem verstopften Abfluss (Testeure Runde 7).
  const gewerke: Gewerk[] = gewerk ? [gewerk] : ['schluessel', 'klempner', 'rohr'];
  const bouton = (k: InterventionId) => {
    const on = inter === k, s = PROBLEME[k].sub;
    return (
      // Jeder Knopf in seinem eigenen Rahmen: check-layout misst eine Umschaltung am Elternteil des ersten Knopfs.
      <div key={k} className="flex">
        <button type="button" aria-pressed={on} onClick={() => { setInter(k); montrer(); }}
          className={`flex min-h-14 max-[359px]:min-h-[4.75rem] w-full items-center justify-between gap-2 rounded-lg border-2 px-3 py-2 text-left text-base font-semibold leading-snug shadow-sm ${on ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
          <span>{on ? `✓ ${PROBLEME[k][l]}` : PROBLEME[k][l]}
            {s && <span className={`block text-xs font-normal ${on ? 'text-white' : 'text-navy-700'}`}>{s[l]}</span>}
          </span><span aria-hidden="true" className="text-xl">›</span>
        </button>
      </div>
    );
  };
  const choixProbleme = (
    <div className="space-y-3">
      {((!gewerk && !(facture && !defaultVille)) || gewerk === 'klempner') && <p className="text-sm font-semibold text-navy-900" data-wasser-zuerst>{T(l, 'Wasser läuft? Ventil zu: unter dem Becken, beim WC hinter oder neben der Toilette; sonst Hauptwasserhahn (Keller).', 'Water running? Close the basin valve or main stopcock. From above? Ring upstairs.')}{l === 'de' && <><br />Wasser kommt von oben? Beim Nachbarn darüber klingeln, dann Notruf der Hausverwaltung.</>}</p>}
      <span id={`${id}-pb-label`} className="block text-sm font-medium text-navy-700">{qui ? T(l, 'Tippen Sie auf Ihr Problem: Sie sehen, wer meist zahlt, und den üblichen Preis.', 'Tap your problem: you see who usually pays, and the usual price.') : T(l, 'Tippen Sie auf Ihr Problem: der Preis erscheint sofort.', 'Tap your problem: the price shows straight away.')}</span>
      {/* Eine Gruppe je Gewerk: gleich hohe Knöpfe innerhalb der Gruppe (auto-rows-fr). */}
      {gewerke.map((g) => (
        <div key={g} role="group" aria-labelledby={gewerk ? `${id}-pb-label` : `${id}-g-${g}`}>
          {!gewerk && <p id={`${id}-g-${g}`} className="mb-1 text-sm font-bold uppercase tracking-wide text-navy-800">{RUBRIK[g][l]}</p>}
          <div className="grid auto-rows-fr grid-cols-2 gap-2">{INTERVENTIONS.filter((k) => gewerkVon(k) === g).map(bouton)}</div>
          {g === 'schluessel' && <p className="mt-1 text-sm text-navy-800" data-hint-zylinder>{T(l, 'Er will den Zylinder oder das Schloss tauschen? → „Schlüssel dreht sich nicht“ antippen.', 'They want to replace the cylinder or lock? → tap “Key will not turn”.')}</p>}
        </div>
      ))}
    </div>
  );

  const choixLieu = (
    <div role="group" aria-labelledby={`${id}-v-label`}>
      <span id={`${id}-v-label`} className="mb-1 block text-sm font-medium text-navy-700">{T(l, 'Wo sind Sie?', 'Where are you?')}</span>
      <div className="grid grid-cols-2 gap-2">
        {(['top7', 'autre'] as Zone[]).map((k) => (
          <div key={k} className="flex">
            <button type="button" aria-pressed={zone === k} onClick={() => setZone(k)}
              className={`flex min-h-12 w-full items-center justify-center rounded-lg border-2 px-2 py-2 text-center text-sm font-semibold leading-snug ${zone === k ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
              {zone === k ? '✓ ' : ''}{k === 'top7'
                ? (T(l, 'Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart oder Düsseldorf (+11 %)', 'Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart or Düsseldorf (+11%)'))
                : T(l, 'Jede andere Stadt, z. B. Essen, Dortmund, Bremen, Leipzig, Hannover', 'Any other town, e.g. Essen, Dortmund, Bremen, Leipzig, Hanover')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  function Verdict() {
    if (!inter) return null;
    const e = estimer(inter, horaire, zone);
    const v = prix > 0 ? juger(prix, e) : null;
    if (!v) return <>{facture ? T(l, 'Genannter Preis oder Betrag Ihrer Rechnung: wir sagen, ob er normal ist.', 'Price quoted or amount on your bill: we tell you whether it is normal.') : T(l, 'Wir sagen Ihnen, ob er normal ist oder ob Sie ablehnen sollten.', 'We tell you whether it is normal or whether to refuse.')}</>;
    const b$ = eur(e.bas, l), h$ = eur(e.haut, l), p$ = eur(prix, l);
    const TITRE = { juste: T(l, 'Normaler Preis.', 'Normal price.'), bas: T(l, `${eur(prix, l)}: unter dem üblichen Preis.`, `${eur(prix, l)}: below the usual price.`), eleve: T(l, `${eur(prix, l)}: über dem Üblichen, aber unter der Grenze (ablehnen über ${eur(e.alerte, l)}).`, `${eur(prix, l)}: above the usual, but below the limit (refuse above ${eur(e.alerte, l)}).`), anormal: T(l, 'Zu teuer: lehnen Sie ab.', 'Too expensive: refuse.') } as const;
    const attente = horaire !== 'tag' && !!CONSEIL[inter].warten, t0 = estimer(inter, 'tag', zone), ouvre = ouvreTxt();
    const TXT = {
      juste: attente ? T(l, `Bis ${'jour' in ouvre ? ouvre.jour : 'zum nächsten Werktag'} warten: meist ${eur(t0.bas, l)}–${eur(t0.haut, l)}.${ouvre.samedi}`, `Waiting until ${'jour' in ouvre ? ouvre.jour : 'the next working day'}: usually ${eur(t0.bas, l)}–${eur(t0.haut, l)}.${ouvre.samedi}`) : '',
      bas: T(l, `Gut, wenn es wirklich der Gesamtpreis ist (üblich: ${b$} bis ${h$}).`, `Good, if it really is the total price (usual: ${b$} to ${h$}).`),
      eleve: T(l, 'Verhandeln:', 'Negotiate:'),
      anormal: T(l, `${p$} liegt über allen veröffentlichten Preisen (ablehnen über ${eur(e.alerte, l)}).`, `${p$} is above every published price (refuse above ${eur(e.alerte, l)}).`),
    } as const;
    const SAGEN = {
      juste: T(l, `„Einverstanden mit ${p$} als Festpreis, alles inklusive. Bitte per SMS bestätigen.“`, `“Agreed at ${p$} as a fixed price, everything included. Please confirm by text message.”`),
      bas: T(l, `„Bitte bestätigen: ${p$} insgesamt, mit Anfahrt, Zuschlag und Mehrwertsteuer?“`, `“Please confirm: ${p$} in total, with call-out, surcharge and VAT?”`),
      eleve: T(l, `„Üblich sind bis ${h$}. Ich zahle ${h$}, alles inklusive.“`, `“The usual price is up to ${h$}. I will pay ${h$}, everything included.”`),
      anormal: T(l, `„Ich zahle höchstens ${h$}, alles inklusive.“`, `“I will pay at most ${h$}, everything included.”`),
    } as const;
    const tausch = TAUSCH[inter];
    const zyl = v === 'anormal' && tausch === 'zylinder';
    const etapes = zyl
      ? [T(l, 'Ohne schriftliche Angabe von Zylinder und Preis: ablehnen.', 'Without the cylinder and its price in writing: refuse.')]
      : v === 'anormal' && facture
      ? [T(l, 'Nicht anfangen lassen.', 'Do not let them start.'), T(l, 'Sie dürfen ihn wegschicken.', 'You may send them away.')]
      : v === 'anormal' && tausch
      ? [T(l, 'Nur mit schriftlicher Aufstellung zustimmen: Arbeit, Teil, Anfahrt.', 'Only agree with a written breakdown: labour, part, call-out.'), T(l, 'Sonst ablehnen und eine zweite Firma fragen.', 'Otherwise refuse and ask a second firm.')]
      : v === 'anormal'
      ? [T(l, 'Am Telefon: ablehnen und eine andere Firma anrufen.', 'On the phone: refuse and call another firm.'), T(l, 'Schon vor Ort: nicht anfangen lassen.', 'Already there: do not let them start.')]
      : v === 'eleve'
        ? [T(l, 'Fragen Sie, warum es mehr kostet, und lassen Sie es sich schriftlich geben.', 'Ask why it costs more, and get it in writing.')]
        : [T(l, 'Lassen Sie den Gesamtpreis bestätigen, bevor er anfängt.', 'Have the total price confirmed before they start.')];
    etapes.push(T(l, 'Zahlen Sie per Karte oder Überweisung, nicht bar.', 'Pay by card or bank transfer, not cash.'));
    const COULEUR = { anormal: 'bg-red-50 text-red-900', eleve: 'bg-amber-50 text-amber-900', juste: 'bg-green-50 text-green-900', bas: 'bg-navy-50 text-navy-900' } as const;
    return (
      <span data-verdict={v} className={`mt-1 block rounded-lg px-3 py-2 text-sm ${COULEUR[v]}`}>
        <strong className="block text-base" data-verdict-titre>{v === 'anormal' ? T(l, `${p$} ist zu viel. Üblich jetzt: ${b$} bis ${h$}.`, `${p$} is too much. Usual now: ${b$} to ${h$}.`) : v === 'juste' ? T(l, `${p$}: normaler Preis für jetzt (${b$}–${h$}).`, `${p$}: normal price for now (${b$}–${h$}).`) : TITRE[v]}</strong>
        <span className={v === 'juste' || v === 'anormal' ? 'block text-xs' : 'block'} data-bis-warten={v === 'juste' ? '' : undefined}>{v === 'anormal' ? T(l, `(ablehnen über ${eur(e.alerte, l)})`, `(refuse above ${eur(e.alerte, l)})`) : TXT[v]}</span>
        {MIETER.includes(inter) && <span className="mt-1 block font-semibold" data-mieter>{T(l, 'Mietwohnung? Meist zahlt der Vermieter. Vor dem Ja: Notrufnummer der Hausverwaltung anrufen.', 'Rented flat? The landlord usually pays. Before you say yes: call the building manager’s emergency number.')}</span>}
        {MIETER.includes(inter) && <span className="block" data-eigentuemer>{inter === 'rohrbruch' ? T(l, 'Eigenes Haus oder Eigentumswohnung: meist die Wohngebäudeversicherung.', 'Own house or owner-occupied flat: usually the buildings insurance.') : T(l, 'Eigenes Haus oder Eigentumswohnung: Sie zahlen selbst.', 'Own house or owner-occupied flat: you pay yourself.')}</span>}
        {zyl && <span className="mt-1 block">{T(l, 'Ausnahme: er zeigt schriftlich, welcher Zylinder es ist und was er kostet.', 'Exception: they show in writing which cylinder it is and what it costs.')}</span>}
        <span className="mt-1 block">{T(l, 'Sagen Sie: ', 'Tell them: ')}<strong>{SAGEN[v]}</strong></span>
        {v === 'juste' && <span className="mt-1 block" data-lockpreis>{T(l, 'Anzeige sagte „ab … €“? Das war ein Lockpreis. Zählt nur der feste Gesamtpreis, nicht „ungefähr“.', 'The ad said “from … €”? That was a teaser price. Only the fixed total counts, not “roughly”.')}</span>}
        {v === 'juste' && (inter === 'tuer_zugefallen' || inter === 'tuer_abgeschlossen') && (
          <span className="mt-1 block" data-zylinder-drin>{T(l, 'Fragen Sie auch: ', 'Also ask: ')}<strong>{T(l, '„Ist ein neuer Zylinder schon drin?“', '“Is a new cylinder already included?”')}</strong></span>
        )}
        {v === 'juste' && e.haut >= 2 * e.bas && gewerkVon(inter) !== 'schluessel' && (
          <span className="mt-1 block" data-large>{T(l, 'Fragen Sie auch: ', 'Also ask: ')}<strong>{gewerkVon(inter) === 'rohr'
            ? T(l, '„Was ist im Preis: nur Spirale, oder Kamera und Hochdruck? Bitte schriftlich.“', '“What is in the price: just a spiral, or camera and high pressure? In writing, please.”')
            : gewerkVon(inter) === 'klempner'
              ? T(l, '„Was ist im Preis: nur abdichten, oder ein Teil tauschen? Bitte schriftlich.“', '“What is in the price: just sealing, or replacing a part? In writing, please.”')
              : T(l, '„Was ist im Preis: nur öffnen, oder ein neuer Zylinder? Bitte schriftlich.“', '“What is in the price: just opening, or a new cylinder? In writing, please.”')}</strong></span>
        )}
        {(v === 'anormal' || v === 'eleve') && tausch && (
          <span className="mt-1 block" data-tausch>{tausch === 'zylinder'
            ? T(l, `Das Teil allein kostet ${eur(P.interventions.zylinder.material_min!, l)} bis ${eur(P.interventions.zylinder.material_max!, l)}, je nach Art: Modell und Preis schriftlich geben lassen.`, `The part alone costs ${eur(P.interventions.zylinder.material_min!, l)} to ${eur(P.interventions.zylinder.material_max!, l)} depending on the type: get the model and price in writing.`)
            : T(l, 'Ausnahme: ein Teil muss getauscht werden. Das steckt nicht im Preis oben: schriftliches Angebot verlangen.', 'Exception: a part must be replaced. That is not in the range: ask for a written quote.')}</span>
        )}
        <span className="mt-2 block" data-maintenant-prix>
          {etapes.map((x, i) => <span key={x} className="block">{i + 1}. {x}</span>)}
        </span>
        {v === 'anormal' && gewerkVon(inter) !== 'schluessel' && <span className="mt-1 block" data-abgedreht>{T(l, 'Wasser ist zu? Dann können Sie den Handwerker wegschicken.', 'Water off? Then you can send the tradesperson away.')}</span>}
        {v === 'anormal' && !facture && <span className="mt-1 block" data-reste>{T(l, 'Er bleibt beim Preis? Sie müssen nichts unterschreiben. Fragen Sie eine zweite Firma nach dem Gesamtpreis am Telefon.', 'They will not budge? You do not have to sign anything. Ask a second firm for the total price on the phone.')}</span>}
        {v === 'anormal' && facture && (
          <span className="mt-2 block border-t border-current/20 pt-2">{T(l, `Schon bezahlt? Bei etwa ${eur(e.wucher, l)} oder mehr (das Dreifache eines normalen Preises) haben Gerichte solche Verträge aufgehoben. `, `Already paid? At about ${eur(e.wucher, l)} or more (three times a normal price) courts have set such contracts aside. `)}
            {recoursHref && <a href={recoursHref} className="font-semibold underline">{T(l, 'Ihr Geld zurückholen', 'Getting your money back')}</a>}
          </span>
        )}
      </span>
    );
  }

  const carte = inter && (() => {
    const e = estimer(inter, horaire, zone);
    return (
      <div id={`${id}-carte`} data-ligne-prix className="scroll-mt-24 space-y-2 rounded-lg bg-accent-50 px-3 py-3 text-navy-900">
        {inter === 'rohrbruch' && <p className="rounded bg-white px-2 py-1 text-base font-bold" data-zuerst>{ZUERST[l]}</p>}
        <p className="text-sm font-semibold" data-rappel>{PROBLEME[inter][l]} · {auto ?? QUAND[horaire][l]} · {OU}</p>
        <p className="text-lg font-bold">{eur(e.bas, l)} – {eur(e.haut, l)}{prix > 0 ? '' : <> · {T(l, 'ablehnen über', 'refuse above')} {eur(e.alerte, l)}</>}</p>
        {horaire === 'tag' && CONSEIL[inter].warten && <p className="text-sm" data-warten>{inter === 'waschbecken' ? `${CONSEIL[inter].warten![l]} ` : ''}{T(l, 'Werktags tagsüber: gleicher Preis wie ein normaler Termin.', 'Weekday daytime: same price as a normal appointment.')}</p>}
        {horaire !== 'tag' && CONSEIL[inter].warten && <p className="text-sm" data-warten><strong>{T(l, 'Jetzt anrufen oder warten? ', 'Call now or wait? ')}</strong>{CONSEIL[inter].warten![l]} {(() => { const t0 = estimer(inter, 'tag', zone), o = ouvreTxt(); if (o.long) return attendre(inter, o, e, t0); return T(l, `${o.label} meist ${eur(t0.bas, l)} bis ${eur(t0.haut, l)} statt jetzt ${eur(e.bas, l)} bis ${eur(e.haut, l)}.${o.samedi}`, `${o.label} usually ${eur(t0.bas, l)} to ${eur(t0.haut, l)} instead of ${eur(e.bas, l)} to ${eur(e.haut, l)} now.${o.samedi}`); })()}</p>}
        <p className="text-sm" data-calcule-pour>
          {auto ? T(l, `Preis für jetzt, ${jetzt?.getDay() === 6 && horaire === 'abends' ? 'Samstagstarif' : TARIF[horaire][l]}. `, `Price for now, ${jetzt?.getDay() === 6 && horaire === 'abends' ? 'Saturday rate' : TARIF[horaire][l]}. `) : `${TARIF[horaire][l].replace(/^./, (c) => c.toUpperCase())}. `}
          <button type="button" className="min-h-9 whitespace-nowrap font-semibold text-accent-700 underline"
            onClick={() => { setVoirQuand(true); setTimeout(() => document.getElementById(`${id}-h`)?.focus(), 0); }}>
            {T(l, 'Uhrzeit ändern', 'Change the time')}
          </button>
        </p>
        {voirQuand && (
          <SelectField id={`${id}-h`} label={T(l, 'Wann?', 'When?')} value={horaire} onChange={(x) => { setHoraire(x as Horaire); setAuto(null); }}
            options={(Object.keys(QUAND) as Horaire[]).map((k) => ({ value: k, label: QUAND[k][l].replace(/^./, (c) => c.toUpperCase()) }))} />
        )}
        <div data-lieu>{choixLieu}</div>
        {zone === 'top7' && (!ville || ville.id === 'muenchen') && <p className="text-sm" data-muenchen>{T(l, 'München: eher am oberen Rand der Spanne rechnen. Das Preisniveau liegt dort laut Regionalem Preisindex rund 24 % über dem Durchschnitt, wir rechnen für alle sieben Städte mit 11 %.', 'Munich: expect the upper end of the range. Its price level is about 24% above average according to the regional price index; we use 11% for all seven cities.')}</p>}
        <p className="text-sm" data-inhalt>{T(l, 'Alles inklusive: Anfahrt, Arbeit, Mehrwertsteuer', 'All in: call-out, labour, VAT')}{horaire !== 'tag' ? T(l, ' und Zuschlag', ' and surcharge') : ''}. {INHALT[inter][l]}<span className="block" data-glossar>{horaire === 'tag' ? T(l, 'Anfahrt = Fahrtkosten.', 'Call-out = travel cost.') : T(l, 'Anfahrt = Fahrtkosten, Zuschlag = Aufpreis abends, nachts, am Wochenende und an Feiertagen.', 'Call-out = travel cost, surcharge = extra charge in the evening, at night, at weekends and on holidays.')}</span>{SPANNE[inter] ? <span className="block" data-spanne>{SPANNE[inter]![l]}</span> : null}{(P.interventions[inter] as { estimation?: boolean }).estimation ? <span className="block" data-schaetzung>{inter === 'kleinreparatur' ? T(l, 'Geschätzt aus ADAC-Stundensätzen plus Anfahrt', 'Estimated from ADAC hourly rates plus call-out') : T(l, 'Geschätzt aus ADAC-Preisen für Öffnen plus neuen Zylinder', 'Estimated from ADAC prices for opening plus a new cylinder')}{methodHref ? <> (<a href={methodHref} className="underline">{T(l, 'Methode', 'method')}</a>)</> : null}.</span> : null}</p>
        <p className="text-sm" data-zwei>{gewerkVon(inter) === 'schluessel' ? T(l, 'Zwei Preise genannt (z. B. Öffnen + Zylinder)? Tippen Sie die Summe ein.', 'Two prices quoted (e.g. opening + cylinder)? Type the total.') : T(l, 'Zwei Preise genannt (z. B. Anfahrt + Arbeit)? Tippen Sie die Summe ein.', 'Two prices quoted (e.g. call-out + labour)? Type the total.')}</p>
        {/* Défilement seulement en quittant le champ (blur, Entrée, « Fertig »), jamais pendant la saisie ni par minuteur. */}
        <div onBlur={() => { if (prix > 0) montrer(); }} onKeyDown={(ev) => { if (ev.key === 'Enter' && prix > 0) (ev.target as HTMLElement).blur(); }}>
          <NumberField id={`${id}-p`} label={T(l, 'Gesamtbetrag (alles zusammen)', 'Total amount (everything together)')} value={prix} onChange={setPrix} unit="€" max={10000}
          placeholder={T(l, 'Genannter Preis', 'Price quoted')} help={<Verdict />} />
        </div>
        {(inter === 'rohrbruch' || inter === 'rohr_undicht') && <p className="text-sm" data-abdichten>{ABDICHTEN[l]}</p>}
        <p className="text-sm" data-sofort>{(() => { const s = CONSEIL[inter].sofort[l], m = s.match(/^(Vorher|First): /); return m ? <><strong>{m[0]}</strong>{s.slice(m[0].length)}</> : <><strong>{T(l, 'Sofort: ', 'Right now: ')}</strong>{s}</>; })()}</p>
        <p className="text-sm" data-wer><strong>{T(l, 'Wer zahlt? ', 'Who pays? ')}</strong>{qui && MIETER.includes(inter) ? T(l, 'Mietwohnung: meist der Vermieter, vorher Hausverwaltung anrufen. ', 'Rented flat: usually the landlord, call the building manager first. ') : ''}{CONSEIL[inter].wer[l]}</p>
        {gewerkVon(inter) !== 'schluessel' && inter !== 'kleinreparatur' && <p className="text-sm" data-eigentum>{EIGENTUM[l]}</p>}
        {(inter === 'rohrbruch' || inter === 'rohr_undicht') && <p className="text-sm" data-hauseigentuemer><strong>{T(l, 'Eigenes Haus: ', 'Own house: ')}</strong>{HAUSEIG[l].replace(/^[^:]+: /, '')}</p>}
      </div>
    );
  })();

  const form = (
    <>
      {choixProbleme}
      {!inter && <p className="-mt-2 text-sm text-navy-700" data-attente>{T(l, 'Man hat Ihnen schon einen Preis genannt? Tippen Sie zuerst Ihr Problem an: dann erscheint ein Feld für den Preis.', 'Already been quoted a price? First tap your problem: a box for the price will appear.')}</p>}
      {urgence && (
        <p className="-mt-2 space-y-1 text-sm" data-urgence>
          {recoursHref && <a href={recoursHref} className="block font-semibold text-accent-700 underline">{T(l, 'Schon zu viel bezahlt? Ihre Rechte', 'Already overpaid? Your rights')}</a>}
        </p>
      )}
      {carte}
      {inter && !(prix > 0) && (
        <div className="-mt-2 rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-900" data-bref data-finden>
          <p className="font-semibold">{T(l, 'Jemanden finden, jetzt', 'Finding someone, now')}</p>
          <ol className="list-decimal pl-5">
            <li>{T(l, `Auf einer Karte suchen: „${SUCHE[gewerkVon(inter)].de} + Ihr Stadtteil“.`, `Search a map for “${SUCHE[gewerkVon(inter)].en} + your district”.`)}</li>
            <li>{T(l, 'Eine Firma mit echter Adresse und Bewertungen wählen. Anzeigen „Gesponsert“ ohne Adresse meiden.', 'Choose a firm with a real address and reviews. Avoid “Gesponsert” (sponsored) ads without an address.')}</li>
            <li>{T(l, 'Zwei Firmen anrufen, den Gesamtpreis erfragen und mit dem Preis oben vergleichen.', 'Call two firms, ask for the total price and compare it with the price above.')}</li>
            {gewerkVon(inter) === 'schluessel' && <li>{T(l, 'Hausrat-Vertrag oder Schutzbrief? Erst deren Hotline anrufen: manche zahlen den Einsatz.', 'Contents insurance or an assistance plan? Call their hotline first: some pay for the job.')}</li>}
            <li>{T(l, 'Per Karte oder Überweisung zahlen, nicht bar.', 'Pay by card or bank transfer, not cash.')}</li>
          </ol>
        </div>
      )}
    </>
  );

  const result = inter ? (() => {
    const e = estimer(inter, horaire, zone);
    const srcs = [...new Set(P.interventions[inter].prix.map((p) => p.src as keyof typeof P.sources))];
    return (
      <details className="text-sm text-navy-800" data-mehr>
        <summary className="cursor-pointer font-semibold text-accent-700 underline">{T(l, 'Mehr dazu: Quellen und Ihre Rechte ▾', 'More: sources and your rights ▾')}</summary>
        <div className="mt-2 space-y-2">
          <p>{T(l, 'Quelle des Tagespreises: ', 'Source of the daytime price: ')}{srcs.map((k) => `${P.sources[k].label[l].split(' — ')[0]} (${displayDate(P.sources[k].published, l === 'en' ? 'en-GB' : 'de-DE')})`).join(', ')}.
            {e.estimation ? T(l, ' Preisbereich teilweise von uns geschätzt.', ' Range partly estimated by us.') : ''}
            {T(l, ' Zuschläge: +50 % abends und samstags, +50 bis +100 % nachts, sonn- und feiertags. In den sieben größten Städten (Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf) +11 % (Regionaler Preisindex). Ablehnen über: der teuerste veröffentlichte Preis plus 10 %. Mehr verlangt keine Firma, die ihre Preise veröffentlicht. Gilt zur selben Uhrzeit und am selben Ort. Eine Schätzung, kein amtlicher Tarif.', ' Surcharges: +50% evenings and Saturdays, +50 to +100% at night, Sundays and holidays. In the seven largest cities (Berlin, Hamburg, Munich, Cologne, Frankfurt, Stuttgart, Düsseldorf) +11% (regional price index). Refuse above: the dearest published price plus 10%. No firm that publishes its prices asks more. It applies to the same time and place. An estimate, not an official rate.')}</p>
          <p>{T(l, 'Wucher: wer eine Notlage ausnutzt, macht sich strafbar (Strafgesetzbuch, § 291), der Vertrag ist nichtig (Bürgerliches Gesetzbuch, § 138). Ausgesperrt sein ist schon eine solche Notlage (Bundesgerichtshof, 2020).', 'Usury: exploiting someone’s predicament is a criminal offence (Criminal Code, s. 291) and the contract is void (Civil Code, s. 138). Being locked out is already such a predicament (Federal Court of Justice, 2020).')}</p>
          <p>{T(l, 'Wir sind kein Handwerksbetrieb und schicken niemanden. ', 'We are not a trade firm and send no one. ')}{methodHref && <a href={methodHref} className="font-medium text-accent-700 underline">{T(l, 'Woher die Preise kommen', 'Where the prices come from')}</a>}</p>
        </div>
      </details>
    );
  })() : null;
  return <Shell id={id} form={form} result={result} rappel={false} />;
}
