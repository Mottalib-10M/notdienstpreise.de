import { describe, expect, it } from 'vitest';
import { creneau, feiertage, ostern, maintenant, texteOuvre } from './creneau';

describe('Zeitfenster nach der Uhr des Besuchers', () => {
  it('werktags 8–18 Uhr = tagsüber, 18–22 Uhr = abends, ab 22 Uhr = nachts', () => {
    expect(creneau(new Date(2026, 10, 24, 10))).toBe('tag'); // Dienstag
    expect(creneau(new Date(2026, 10, 24, 18))).toBe('abends');
    expect(creneau(new Date(2026, 10, 24, 22))).toBe('nachts');
    expect(creneau(new Date(2026, 10, 24, 7))).toBe('nachts');
  });
  it('Samstag tagsüber = abends-Tarif, Sonntag = Sonn- und Feiertag', () => {
    expect(creneau(new Date(2026, 10, 28, 11))).toBe('abends');
    expect(creneau(new Date(2026, 10, 28, 23))).toBe('nachts');
    expect(creneau(new Date(2026, 10, 29, 11))).toBe('sonntag');
    expect(creneau(new Date(2026, 10, 29, 3))).toBe('sonntag');
  });
  it('bundesweite Feiertage: Ostern 2027 am 28. März, Tag der Deutschen Einheit, Weihnachten', () => {
    expect(ostern(2027).getDate()).toBe(28);
    expect(ostern(2026).getMonth()).toBe(3); // 5. April 2026
    expect(feiertage(2027)).toContain('2027-03-26'); // Karfreitag
    expect(creneau(new Date(2026, 9, 3, 10))).toBe('sonntag');
    expect(creneau(new Date(2026, 11, 25, 10))).toBe('sonntag');
  });
  it('« jetzt » auf Deutsch und Englisch', () => {
    expect(maintenant(new Date(2026, 10, 29, 22), 'de')).toBe('Sonntag, 22:00');
    expect(maintenant(new Date(2026, 10, 27, 18, 30), 'de')).toBe('Freitag, 18:30');
    expect(maintenant(new Date(2026, 10, 29, 22), 'en')).toBe('Sunday 10:00 pm');
    expect(maintenant(new Date(2027, 2, 29, 10), 'de')).toBe('Ostermontag, 10:00');
  });
  it('nächster Werktag: Freitag 18:30, Samstag 20 Uhr, Sonntag 9 Uhr → Montag', () => {
    expect(texteOuvre(new Date(2026, 10, 27, 18, 30), 'de')).toMatchObject({ jour: 'Montag', nuits: 3, long: true, label: 'Nächster Werktag (Montag)', samedi: ' Samstag gilt derselbe Tarif wie jetzt.' });
    expect(texteOuvre(new Date(2026, 10, 28, 20), 'de')).toMatchObject({ jour: 'Montag', nuits: 2, long: true, label: 'Nächster Werktag (Montag)', samedi: '' });
    expect(texteOuvre(new Date(2026, 10, 29, 9), 'de')).toMatchObject({ jour: 'Montag', nuits: 1, long: true, label: 'Nächster Werktag (Montag)', samedi: '' });
    expect(texteOuvre(new Date(2026, 10, 24, 21, 30), 'de')).toMatchObject({ jour: 'Mittwoch', nuits: 1, long: false });
    expect(texteOuvre(new Date(2026, 11, 24, 20), 'de').label).toBe('Nächster Werktag (Montag)'); // 25./26.12. Feiertage, dann Wochenende
    expect(texteOuvre(new Date(2026, 10, 24, 7), 'de').label).toBe('Nächster Werktag (Dienstag)'); // vor 8 Uhr: heute
    expect(texteOuvre(new Date(2027, 2, 29, 10), 'de').label).toBe('Nächster Werktag (Dienstag)'); // Ostermontag → Dienstag
    expect(texteOuvre(new Date(2027, 2, 25, 19), 'de').label).toBe('Nächster Werktag (Dienstag)'); // Gründonnerstag: Karfreitag, Wochenende, Ostermontag übersprungen
  });
});
