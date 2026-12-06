import { cvFor, Profile } from './profile';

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
