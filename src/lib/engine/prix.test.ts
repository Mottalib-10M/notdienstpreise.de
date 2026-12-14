import { describe, expect, it } from 'vitest';
import { estimer, juger, etapesSeuil, mentionsManquantes, INTERVENTIONS, HORAIRES, MENTIONS, interventionsDe } from './prix';
import { P } from './params';

const Z = ['top7', 'autre'] as const;

describe('üblicher Preis = veröffentlichte Spannen (Mediane)', () => {
  it('Tür zugefallen, werktags tagsüber = ADAC 80–150 €, ablehnen über 165 €', () => {
    expect(estimer('tuer_zugefallen')).toMatchObject({ bas: 80, haut: 150, alerte: 165, wucher: 345, nbSources: 1 });
  });
  it('Toilette: Median aus trustlocal (80–250) und ADAC (250–300) = 165–275', () => {
    expect(estimer('toilette')).toMatchObject({ bas: 165, haut: 275, alerte: 330 });
  });
  it('kleine Klempner-Reparatur = 30–80 € Anfahrt + 80–120 € für 1 Stunde, als Schätzung markiert', () => {
    expect(estimer('kleinreparatur')).toMatchObject({ bas: 110, haut: 200, estimation: true });
  });
});

describe('Zuschläge je Zeitfenster', () => {
  it('nachts: +50 % unten, +100 % oben; Tür zugefallen 120–300 €', () => {
    expect(estimer('tuer_zugefallen', 'nachts')).toMatchObject({ bas: 120, haut: 300, alerte: 330 });
  });
  it('abends: +50 % auf beide Grenzen', () => {
    expect(estimer('waschbecken', 'abends')).toMatchObject({ bas: 120, haut: 300 });
  });
  it('kein Zuschlag auf das Material: Zylinder nachts = (60−15)×1,5+15 bis (250−200)×2+200', () => {
    expect(estimer('zylinder', 'nachts')).toMatchObject({ bas: 85, haut: 300 });
  });
  it('Sonn- und Feiertag = gleiche Faktoren wie nachts', () => {
    expect(estimer('rohrbruch', 'sonntag')).toEqual({ ...estimer('rohrbruch', 'nachts'), horaire: 'sonntag' });
  });
});

describe('Top-7-Städte × 1,11 (IW/BBSR)', () => {
  it('Tür zugefallen tagsüber in Berlin: 80×1,11 → 90, 150×1,11 → 165', () => {
    expect(estimer('tuer_zugefallen', 'tag', 'top7')).toMatchObject({ bas: 90, haut: 165, alerte: 185 });
  });
});

describe('Invarianten für jede Leistung, jedes Zeitfenster, jede Zone', () => {
  it('bas ≤ haut < alerte < wucher, alles Vielfache von 5', () => {
    for (const id of INTERVENTIONS) for (const h of HORAIRES) for (const z of Z) {
      const e = estimer(id, h, z);
      expect(e.bas).toBeLessThanOrEqual(e.haut);
      expect(e.alerte).toBeGreaterThan(e.haut);
      expect(e.wucher).toBeGreaterThan(e.alerte);
      for (const x of [e.bas, e.haut, e.alerte, e.wucher]) expect(x % 5).toBe(0);
    }
  });
  it('später ist nie billiger: tag ≤ abends ≤ nachts', () => {
    for (const id of INTERVENTIONS) {
      const [t, a, n] = (['tag', 'abends', 'nachts'] as const).map((h) => estimer(id, h));
      expect(t.haut).toBeLessThanOrEqual(a.haut);
      expect(a.haut).toBeLessThanOrEqual(n.haut);
    }
  });
  it('die Schritte der Methodenseite ergeben die Schwelle des Rechners', () => {
    for (const id of INTERVENTIONS) for (const h of HORAIRES) for (const z of Z) expect(etapesSeuil(id, h, z).seuil).toBe(estimer(id, h, z).alerte);
  });
  it('jedes Gewerk hat drei Probleme', () => {
    for (const g of Object.keys(P.gewerke) as Array<keyof typeof P.gewerke>) expect(interventionsDe(g)).toHaveLength(3);
  });
});

describe('Urteil über einen genannten Preis, an den Grenzen', () => {
  const e = estimer('tuer_zugefallen');
  it('80 und 150 € = üblich, 79 € = niedrig, 151 € = teuer, 166 € = ablehnen', () => {
    expect(juger(80, e)).toBe('juste');
    expect(juger(150, e)).toBe('juste');
    expect(juger(79, e)).toBe('bas');
    expect(juger(151, e)).toBe('eleve');
    expect(juger(165, e)).toBe('eleve');
    expect(juger(166, e)).toBe('anormal');
  });
  it('unter der Spanne = « bas »: 289 € für eine abgeschlossene Tür nachts', () => {
    const n = estimer('tuer_abgeschlossen', 'nachts');
    expect(n.bas).toBeGreaterThan(289);
    expect(juger(289, n)).toBe('bas');
  });
});

describe('Prüfliste', () => {
  it('alles abgehakt = nichts fehlt; nichts abgehakt = alles fehlt', () => {
    expect(mentionsManquantes(MENTIONS)).toEqual([]);
    expect(mentionsManquantes([])).toEqual(MENTIONS);
  });
});
