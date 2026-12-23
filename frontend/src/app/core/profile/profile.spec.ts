import { cvFor, hasContact, Profile } from './profile';

describe('cvFor', () => {
  const profile = (cv: Profile['cv']): Profile => ({ availableForWork: false, cv, links: {} });

  it('returns the CV in the requested locale', () => {
    expect(cvFor(profile({ en: '/cv/en.pdf', es: '/cv/es.pdf' }), 'es')).toBe('/cv/es.pdf');
  });

  it('falls back to the CV in another locale', () => {
    expect(cvFor(profile({ en: '/cv/en.pdf' }), 'es')).toBe('/cv/en.pdf');
  });

  it('returns undefined when there is no CV', () => {
    expect(cvFor(profile({}), 'en')).toBeUndefined();
  });
});

describe('hasContact', () => {
  const profile = (patch: Partial<Profile>): Profile => ({
    availableForWork: false,
    cv: {},
    links: {},
    ...patch,
  });

  it('is false without links or CV', () => {
    expect(hasContact(profile({}))).toBe(false);
  });

  it('is true with any contact link or a CV', () => {
    expect(hasContact(profile({ links: { email: 'me@example.com' } }))).toBe(true);
    expect(hasContact(profile({ links: { github: 'https://github.com/example' } }))).toBe(true);
    expect(hasContact(profile({ cv: { en: '/cv/en.pdf' } }))).toBe(true);
  });
});
