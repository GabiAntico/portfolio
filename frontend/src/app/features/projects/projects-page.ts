import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { ProjectCard } from './project-card';
import { filterByTechnology, technologyOptions } from './technology-filter';

/**
 * Every published project, with a filter by technology.
 * The filter lives in a signal, not in the URL: the prerendered HTML lists every project, and
 * starting from a filtered list on the client would change the DOM while it hydrates (D-038).
 */
@Component({
  selector: 'app-projects-page',
  imports: [TranslocoPipe, ProjectCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-container py-16 sm:py-24">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
        {{ 'projects.title' | transloco }}
      </h1>
      <p class="mt-4 max-w-2xl text-lg text-fg-muted">{{ 'projects.intro' | transloco }}</p>

      @if (projects().length === 0) {
        <p class="mt-12 rounded-xl border border-border bg-surface-subtle p-8 text-fg-muted">
          {{ 'projects.empty' | transloco }}
        </p>
      } @else {
        <div
          role="group"
          aria-labelledby="technology-filter-label"
          class="mt-12 flex flex-wrap items-center gap-2"
        >
          <span id="technology-filter-label" class="mr-2 text-sm font-medium text-fg-muted">
            {{ 'projects.filter.label' | transloco }}
          </span>
          <button
            type="button"
            [attr.aria-pressed]="selected() === null"
            [class]="filterButtonClass"
            (click)="select(null)"
          >
            {{ 'projects.filter.all' | transloco }}
          </button>
          @for (option of options(); track option.name) {
            <button
              type="button"
              [attr.aria-pressed]="selected() === option.name"
              [class]="filterButtonClass"
              (click)="select(option.name)"
            >
              {{ option.name }}
            </button>
          }
        </div>

        <p class="mt-6 text-sm text-fg-muted" aria-live="polite">
          {{
            'projects.results' | transloco: { count: visible().length, total: projects().length }
          }}
        </p>

        <ul class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          @for (project of visible(); track project.id; let first = $first) {
            <li>
              <app-project-card [project]="project" [locale]="locale()" [priority]="first" />
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class ProjectsPage {
  /** Published projects, from the route resolver. */
  readonly projects = input.required<readonly Project[]>();

  private readonly localeService = inject(LocaleService);
  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });

  /** The selected technology, or `null` to show every project. */
  protected readonly selected = signal<string | null>(null);
  protected readonly options = computed(() => technologyOptions(this.projects()));
  protected readonly visible = computed(() => filterByTechnology(this.projects(), this.selected()));

  protected readonly filterButtonClass =
    'rounded-lg border border-border-strong px-3 py-1.5 text-sm font-medium text-fg ' +
    'hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent';

  /** Selects a technology; selecting the active one again shows every project. */
  protected select(technology: string | null): void {
    this.selected.set(this.selected() === technology ? null : technology);
  }
}
