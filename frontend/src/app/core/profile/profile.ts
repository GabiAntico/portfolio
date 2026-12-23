import { InjectionToken } from '@angular/core';
import profileData from '../../../data/profile.json';
import { Locale } from '../i18n/locales';

/**
 * The owner's public profile data, kept apart from components (D-044). Every field is optional
 * in practice: the site shows an element only when its data is here and confirmed by the owner.
 */
export interface Profile {
  /** Shows the "open to job opportunities" badge. Set it only while it is true. */
  readonly availableForWork: boolean;
  /** The CV in each locale: a PDF path under `public/`, e.g. `/cv/gabriel-antico-en.pdf`. */
  readonly cv: Partial<Record<Locale, string>>;
  readonly links: ProfileLinks;
}

export interface ProfileLinks {
  readonly email?: string;
  /** Full `https://` URLs. */
  readonly github?: string;
  readonly linkedin?: string;
}

/** `src/data/profile.json`, validated by `profile-data.spec.ts`. */
export const PROFILE = new InjectionToken<Profile>('PROFILE', {
  providedIn: 'root',
  factory: () => profileData as Profile,
});

/**
 * Whether the profile offers any way to reach the owner: email, LinkedIn, GitHub or a CV. Calls to
 * action that lead to the contact section show only then (D-049).
 */
export function hasContact(profile: Profile): boolean {
  const { email, linkedin, github } = profile.links;
  return [email, linkedin, github, ...Object.values(profile.cv)].some(Boolean);
}

/** The CV in `locale`, or in another locale when that one is missing. */
export function cvFor(profile: Profile, locale: Locale): string | undefined {
  return profile.cv[locale] ?? Object.values(profile.cv).find(Boolean);
}
