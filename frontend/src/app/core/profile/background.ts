import { InjectionToken } from '@angular/core';
import backgroundData from '../../../data/background.json';
import { LocalizedText } from '../i18n/localized-text';

/** Education, work experience or projects: the timeline tells them apart (D-048). */
export type BackgroundKind = 'education' | 'work' | 'projects';

/** An entry of the owner's background timeline. */
export interface BackgroundEntry {
  readonly id: string;
  readonly kind: BackgroundKind;
  readonly title: LocalizedText;
  /** Institution, company or context, once confirmed. */
  readonly subtitle?: LocalizedText;
  readonly description: LocalizedText;
  /** ISO 8601 date (`YYYY-MM-DD`), once confirmed; without it no dates are shown. */
  readonly startDate?: string;
  /** ISO 8601 date (`YYYY-MM-DD`); absent while the entry is ongoing. */
  readonly endDate?: string;
}

/** `src/data/background.json`, newest first, validated by `background-data.spec.ts`. */
export const BACKGROUND = new InjectionToken<readonly BackgroundEntry[]>('BACKGROUND', {
  providedIn: 'root',
  factory: () => backgroundData as readonly BackgroundEntry[],
});
