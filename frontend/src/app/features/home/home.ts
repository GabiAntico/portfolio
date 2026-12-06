import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { ProjectCard } from '../projects/project-card';

/** Home: a hero with a call to action and, when there are any, the featured projects (D-040). */
@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslocoPipe, ProjectCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-container py-20 sm:py-32">
      <p class="text-sm font-medium text-fg-muted sm:text-base">
        {{ 'home.hero.eyebrow' | transloco }}
      </p>
      <h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
        {{ 'home.hero.title' | transloco }}
        <span class="block text-accent">{{ 'home.hero.highlight' | transloco }}</span>
      </h1>
      <p class="mt-6 max-w-2xl text-lg text-fg-muted sm:text-xl">
        {{ 'home.hero.description' | transloco }}
      </p>
      <a
        [routerLink]="['/', locale(), 'projects']"
        class="mt-10 inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
      >
        {{ 'home.hero.cta' | transloco }}
      </a>
    </section>

    @if (featuredProjects().length > 0) {
      <section aria-labelledby="featured-projects" class="page-container pb-24">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="featured-projects" class="text-2xl font-bold tracking-tight sm:text-3xl">
            {{ 'home.featured.title' | transloco }}
          </h2>
          <a
            [routerLink]="['/', locale(), 'projects']"
            class="rounded-lg font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline"
          >
            {{ 'home.featured.all' | transloco }}
          </a>
        </div>
        <ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          @for (project of featuredProjects(); track project.id) {
            <li>
              <app-project-card [project]="project" [locale]="locale()" [headingLevel]="3" />
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class Home {
  /** Featured projects, from the route resolver. */
  readonly featuredProjects = input.required<readonly Project[]>();

  private readonly localeService = inject(LocaleService);
  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });
}
