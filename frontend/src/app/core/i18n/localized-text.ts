import { Locale } from './locales';

/** A text written in every supported locale (D-010). */
export type LocalizedText = Readonly<Record<Locale, string>>;
