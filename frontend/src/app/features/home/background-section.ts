import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { SpySection } from '../../core/layout/active-section';
import { Reveal } from '../../core/motion/reveal';
import { BACKGROUND } from '../../core/profile/background';
import { ProjectYears } from '../projects/project-years';

/**
 * The landing page's background section, `#background` (D-048): a timeline from
 * `background.json`, newest first, that tells education, work experience and projects apart.
 * Dates, and their column, show only once entries have them.
 */
@Component({
  selector: 'app-background-section',
  imports: [RouterLink, TranslocoPipe, Reveal, SpySection, ProjectYears],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="background"
      appSpySection
      aria-labelledby="background-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <p appReveal class="text-sm font-semibold tracking-wider text-accent uppercase">
        {{ 'home.background.eyebrow' | transloco }}
      </p>
      <h2
        appReveal
        id="background-title"
        class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {{ 'home.background.title' | transloco }}
      </h2>
      <p appReveal class="mt-4 max-w-2xl text-lg text-fg-muted">
        {{ 'home.background.intro' | transloco }}
      </p>

      <ol class="mt-12 space-y-10">
        @for (entry of entries; track entry.id) {
          <li appReveal [class]="hasDates ? 'grid gap-2 md:grid-cols-[10rem_1fr] md:gap-8' : ''">
            @if (hasDates) {
              <p class="text-sm font-medium text-fg-muted md:pt-1 md:text-right">
                @if (entry.startDate; as startDate) {
                  <app-project-years [project]="{ startDate, endDate: entry.endDate }" />
                }
              </p>
            }
            <div class="border-l-2 border-border pl-6">
              <p class="text-sm font-semibold text-accent">
                {{ 'home.background.kinds.' + entry.kind | transloco }}
              </p>
              <h3 class="mt-1 text-xl font-bold">{{ entry.title[locale()] }}</h3>
              @if (entry.subtitle; as subtitle) {
                <p class="font-medium text-fg-muted">{{ subtitle[locale()] }}</p>
              }
              <p class="mt-3 max-w-3xl">{{ entry.description[locale()] }}</p>
              @if (entry.kind === 'projects') {
                <a
                  [routerLink]="['/', locale()]"
                  fragment="projects"
                  class="mt-3 inline-block rounded-lg font-semibold text-accent underline-offset-4 hover:text-accent-hover hover:underline"
                >
                  {{ 'home.background.viewProjects' | transloco }}
                </a>
              }
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class BackgroundSection {
  readonly locale = input.required<Locale>();
  protected readonly entries = inject(BACKGROUND);
  /** The date column exists only once some entry has dates. */
  protected readonly hasDates = this.entries.some((entry) => entry.startDate !== undefined);
}
