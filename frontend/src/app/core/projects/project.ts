import { LocalizedText } from '../i18n/localized-text';

export type ProjectStatus = 'draft' | 'published';

/** Where the project stands, shown next to its category (D-050). */
export type ProjectStage = 'in-use' | 'academic' | 'prototype' | 'in-development';

/** The numbered sections of a case study, in display order (D-050). */
export const CASE_STUDY_SECTIONS = [
  'context',
  'solution',
  'contribution',
  'architecture',
  'challenges',
  'results',
] as const;
export type CaseStudySectionId = (typeof CASE_STUDY_SECTIONS)[number];

/**
 * The bodies of a case study's sections, in Markdown with headings from level 3. Architecture is
 * optional: a case study only explains it when it adds something.
 */
export type CaseStudySections = Readonly<
  Record<Exclude<CaseStudySectionId, 'architecture'>, LocalizedText>
> & { readonly architecture?: LocalizedText };

export interface ProjectImage {
  /** Path under `public/`, e.g. `/projects/aulaquest/cover.webp`. */
  readonly src: string;
  readonly alt: LocalizedText;
  /** Intrinsic size in pixels, required by `NgOptimizedImage` to avoid layout shift. */
  readonly width: number;
  readonly height: number;
}

export interface ProjectLink {
  readonly type: 'repository' | 'website';
  readonly url: string;
  /** Tells links of the same type apart, e.g. "Web app" and "Browser extension". */
  readonly label?: LocalizedText;
}

/**
 * A portfolio project (D-011). The static JSON and the phase 3 API share this exact shape.
 */
export interface Project {
  readonly id: string;
  /** URL segment, shared by every locale. */
  readonly slug: string;
  readonly title: LocalizedText;
  /** Short text for cards and link previews. */
  readonly summary: LocalizedText;
  /** Kind of project, e.g. "Web app". */
  readonly category: LocalizedText;
  readonly stage: ProjectStage;
  /** The owner's role, e.g. "Full Stack developer". */
  readonly role: LocalizedText;
  /** Who built it, e.g. "Solo" or "Team of four". */
  readonly team?: LocalizedText;
  /** The case study (D-050). */
  readonly sections: CaseStudySections;
  /** Technologies, not translated. */
  readonly stack: readonly string[];
  readonly coverImage: ProjectImage;
  readonly gallery: readonly ProjectImage[];
  readonly links: readonly ProjectLink[];
  /** ISO 8601 date (`YYYY-MM-DD`). */
  readonly startDate: string;
  /** ISO 8601 date (`YYYY-MM-DD`); absent while the project is ongoing. */
  readonly endDate?: string;
  readonly featured: boolean;
  /** Display position, ascending. */
  readonly order: number;
  readonly status: ProjectStatus;
}
