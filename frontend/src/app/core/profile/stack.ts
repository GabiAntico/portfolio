import { InjectionToken } from '@angular/core';
import stackData from '../../../data/stack.json';
import { Locale } from '../i18n/locales';
import { LocalizedText } from '../i18n/localized-text';

/** A technology name, the same in every locale, or a concept written in each locale. */
export type Technology = string | LocalizedText;

/** A group of the stack section; its title and description are `home.stack.groups.<id>.*`. */
export interface StackGroup {
  readonly id: string;
  readonly technologies: readonly Technology[];
}

/** The owner's technical skills (D-047), shown by the landing page's stack section. */
export interface Stack {
  /** Technologies shown as the main stack; each must be in a group. */
  readonly highlighted: readonly string[];
  readonly groups: readonly StackGroup[];
}

/** `src/data/stack.json`, validated by `stack-data.spec.ts`. */
export const STACK = new InjectionToken<Stack>('STACK', {
  providedIn: 'root',
  factory: () => stackData as Stack,
});

/** The name of `technology` in `locale`. */
export function technologyName(technology: Technology, locale: Locale): string {
  return typeof technology === 'string' ? technology : technology[locale];
}
