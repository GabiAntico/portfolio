import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../core/config/site-config';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';
import { renderMarkdown } from '../../core/markdown/render-markdown';
import { Project } from '../../core/projects/project';
import { SeoService } from '../../core/seo/seo.service';
import { ProjectYears } from './project-years';

/** One project: summary, links, cover, Markdown description, role, technologies and gallery. */
@Component({
  selector: 'app-project-detail-page',
  imports: [NgOptimizedImage, RouterLink, TranslocoPipe, ProjectYears],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="page-container py-16 sm:py-24">
      <a
        [routerLink]="['/', locale()]"
        fragment="projects"
        class="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-fg-muted hover:text-fg"
      >
        <svg
          aria-hidden="true"
          class="size-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        {{ 'projects.detail.back' | transloco }}
      </a>

      <header class="mt-8 max-w-3xl">
        <p class="text-sm text-fg-muted"><app-project-years [project]="project()" /></p>
        <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {{ project().title[locale()] }}
        </h1>
        <p class="mt-4 text-lg text-fg-muted">{{ project().summary[locale()] }}</p>
        @if (project().links.length > 0) {
          <ul
            [attr.aria-label]="'projects.detail.links' | transloco"
            class="mt-6 flex flex-wrap gap-3"
          >
            @for (link of project().links; track link.url) {
              <li>
                <a
                  [href]="link.url"
                  class="inline-flex items-center rounded-lg border border-border-strong px-4 py-2 text-sm font-medium text-fg hover:border-accent"
                >
                  {{ link.label?.[locale()] ?? ('projects.detail.link.' + link.type | transloco) }}
                </a>
              </li>
            }
          </ul>
        }
      </header>

      <img
        [ngSrc]="project().coverImage.src"
        [width]="project().coverImage.width"
        [height]="project().coverImage.height"
        [alt]="project().coverImage.alt[locale()]"
        priority
        class="mt-10 h-auto w-full rounded-xl border border-border"
      />

      <div class="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div class="markdown max-w-3xl" [innerHTML]="descriptionHtml()"></div>
        <aside class="flex flex-col gap-8">
          <section aria-labelledby="project-role">
            <h2 id="project-role" class="text-sm font-semibold text-fg-muted">
              {{ 'projects.detail.role' | transloco }}
            </h2>
            <p class="mt-2">{{ project().role[locale()] }}</p>
          </section>
          <section aria-labelledby="project-stack">
            <h2 id="project-stack" class="text-sm font-semibold text-fg-muted">
              {{ 'projects.stack' | transloco }}
            </h2>
            <ul class="mt-3 flex flex-wrap gap-2">
              @for (technology of project().stack; track technology) {
                <li class="rounded-lg border border-border px-2 py-0.5 text-sm font-medium">
                  {{ technology }}
                </li>
              }
            </ul>
          </section>
        </aside>
      </div>

      @if (project().gallery.length > 0) {
        <section aria-labelledby="project-gallery" class="mt-16">
          <h2 id="project-gallery" class="text-2xl font-bold tracking-tight">
            {{ 'projects.detail.gallery' | transloco }}
          </h2>
          <ul class="mt-6 grid gap-6 sm:grid-cols-2">
            @for (image of project().gallery; track image.src) {
              <li>
                <img
                  [ngSrc]="image.src"
                  [width]="image.width"
                  [height]="image.height"
                  [alt]="image.alt[locale()]"
                  class="h-auto w-full rounded-xl border border-border"
                />
              </li>
            }
          </ul>
        </section>
      }
    </article>
  `,
})
export class ProjectDetailPage {
  /** The project of the `:slug` parameter, from the route resolver. */
  readonly project = input.required<Project>();

  private readonly localeService = inject(LocaleService);
  private readonly seo = inject(SeoService);
  private readonly site = inject(SITE_CONFIG);

  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });
  protected readonly descriptionHtml = computed(() =>
    renderMarkdown(this.project().description[this.locale()]),
  );

  constructor() {
    // The content comes from data, so this page sets its own SEO tags (D-035). The effect also
    // runs again when the language changes, which reuses this component.
    effect(() => {
      const project = this.project();
      const locale = this.locale();
      this.seo.apply(
        {
          title: `${project.title[locale]} — ${this.site.name}`,
          description: project.summary[locale],
          image: project.coverImage,
        },
        `/${locale}/projects/${project.slug}`,
        locale,
      );
    });
  }
}
