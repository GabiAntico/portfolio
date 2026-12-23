import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { SpySection } from '../../core/layout/active-section';
import { Reveal } from '../../core/motion/reveal';
import { STACK, technologyName } from '../../core/profile/stack';
import { Project } from '../../core/projects/project';

/** The projects that use each technology, keyed by its lowercase name (D-047). */
export function projectsByTechnology(
  projects: readonly Project[],
): ReadonlyMap<string, readonly Project[]> {
  const byTechnology = new Map<string, Project[]>();
  for (const project of projects) {
    for (const technology of new Set(project.stack.map((name) => name.toLowerCase()))) {
      byTechnology.set(technology, [...(byTechnology.get(technology) ?? []), project]);
    }
  }
  return byTechnology;
}

/**
 * The landing page's stack section, `#stack` (D-047): six groups of technologies from
 * `stack.json`. A technology used by a published project is a toggle button that lists those
 * projects, linked to their case studies; the others are plain text.
 */
@Component({
  selector: 'app-stack-section',
  imports: [RouterLink, TranslocoPipe, Reveal, SpySection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="stack"
      appSpySection
      aria-labelledby="stack-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <p appReveal class="text-sm font-semibold tracking-wider text-accent uppercase">
        {{ 'home.stack.eyebrow' | transloco }}
      </p>
      <h2 appReveal id="stack-title" class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {{ 'home.stack.title' | transloco }}
      </h2>
      <p appReveal class="mt-4 max-w-2xl text-lg text-fg-muted">
        {{ 'home.stack.intro' | transloco }}
      </p>
      @if (stack.highlighted.length > 0) {
        <p appReveal class="mt-6 text-fg-muted">
          <span class="font-semibold text-fg">{{ 'home.stack.main' | transloco }}:</span>
          {{ stack.highlighted.join(' · ') }}
        </p>
      }

      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (group of groups(); track group.id) {
          <li appReveal class="rounded-xl border border-border bg-surface-subtle p-6">
            <h3 class="font-bold">{{ 'home.stack.groups.' + group.id + '.title' | transloco }}</h3>
            <p class="mt-1 text-sm text-fg-muted">
              {{ 'home.stack.groups.' + group.id + '.description' | transloco }}
            </p>
            <ul class="mt-4 flex flex-wrap gap-2">
              @for (technology of group.technologies; track technology.name) {
                <li>
                  @if (technology.projects.length > 0) {
                    <button
                      type="button"
                      class="rounded-lg border px-2 py-0.5 text-sm font-medium underline decoration-dotted underline-offset-4 transition-colors"
                      [class]="
                        technology.highlighted || selected() === technology.key
                          ? 'border-accent text-fg'
                          : 'border-border-strong text-fg-muted hover:text-fg'
                      "
                      [attr.aria-pressed]="selected() === technology.key"
                      aria-controls="stack-projects"
                      (click)="toggle(technology.key)"
                    >
                      {{ technology.name }}
                    </button>
                  } @else {
                    <span
                      class="block rounded-lg border px-2 py-0.5 text-sm font-medium"
                      [class]="
                        technology.highlighted
                          ? 'border-accent text-fg'
                          : 'border-border text-fg-muted'
                      "
                    >
                      {{ technology.name }}
                    </span>
                  }
                </li>
              }
            </ul>
          </li>
        }
      </ul>

      <div id="stack-projects" aria-live="polite" class="mt-6">
        @if (selectedProjects(); as selection) {
          <p class="font-semibold">
            {{ 'home.stack.usedIn' | transloco: { technology: selection.name } }}
          </p>
          <ul class="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            @for (project of selection.projects; track project.id) {
              <li>
                <a
                  [routerLink]="['/', locale(), 'projects', project.slug]"
                  class="rounded-lg font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline"
                >
                  {{ project.title[locale()] }}
                </a>
              </li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class StackSection {
  /** Every published project, in display order. */
  readonly projects = input.required<readonly Project[]>();
  readonly locale = input.required<Locale>();

  protected readonly stack = inject(STACK);
  /** Lowercase name of the selected technology. */
  protected readonly selected = signal<string | undefined>(undefined);

  private readonly evidence = computed(() => projectsByTechnology(this.projects()));
  protected readonly groups = computed(() => {
    const locale = this.locale();
    const highlighted = new Set(this.stack.highlighted.map((name) => name.toLowerCase()));
    return this.stack.groups.map((group) => ({
      id: group.id,
      technologies: group.technologies.map((technology) => {
        const key = technologyName(technology, 'en').toLowerCase();
        return {
          key,
          name: technologyName(technology, locale),
          highlighted: highlighted.has(key),
          projects: this.evidence().get(key) ?? [],
        };
      }),
    }));
  });
  protected readonly selectedProjects = computed(() => {
    const key = this.selected();
    const technology = this.groups()
      .flatMap((group) => group.technologies)
      .find((candidate) => candidate.key === key);
    return technology && technology.projects.length > 0 ? technology : undefined;
  });

  protected toggle(key: string): void {
    this.selected.update((current) => (current === key ? undefined : key));
  }
}
