import { LocalizedText } from '../i18n/localized-text';

export type ProjectStatus = 'draft' | 'published';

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
  /** Full description, in Markdown. */
  readonly description: LocalizedText;
  /** What the owner did in the project. */
  readonly role: LocalizedText;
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
