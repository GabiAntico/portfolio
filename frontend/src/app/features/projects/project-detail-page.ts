import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../core/config/site-config';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';
import { renderMarkdown } from '../../core/markdown/render-markdown';
import { ProjectCover } from '../../core/motion/project-cover';
import { Reveal } from '../../core/motion/reveal';
import { CASE_STUDY_SECTIONS, Project } from '../../core/projects/project';
import { SeoService } from '../../core/seo/seo.service';
import { AdjacentProjects } from './project.resolver';
import { ProjectYears } from './project-years';

/**
 * A case study (D-050): category and stage, title and summary, cover, key facts (role, team,
 * period, stack), links, the numbered sections the project has, screenshots and links to the
 * previous and next projects.
 */
@Component({
  selector: 'app-project-detail-page',
  imports: [NgOptimizedImage, RouterLink, TranslocoPipe, ProjectCover, ProjectYears, Reveal],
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
        <p class="text-sm font-semibold tracking-wider text-accent uppercase">
          {{ project().category[locale()] }} ·
          {{ 'projects.stage.' + project().stage | transloco }}
        </p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          {{ project().title[locale()] }}
        </h1>
        <p class="mt-4 text-lg text-fg-muted">{{ project().summary[locale()] }}</p>
      </header>

      <img
        [ngSrc]="project().coverImage.src"
        [width]="project().coverImage.width"
        [height]="project().coverImage.height"
        [alt]="project().coverImage.alt[locale()]"
        priority
        [appProjectCover]="project().slug"
        class="mt-10 h-auto w-full rounded-xl border border-border"
      />

      <dl
        appReveal
        class="mt-10 grid gap-6 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <dt class="text-sm font-semibold text-fg-muted">
            {{ 'projects.detail.role' | transloco }}
          </dt>
          <dd class="mt-1">{{ project().role[locale()] }}</dd>
        </div>
        @if (project().team; as team) {
          <div>
            <dt class="text-sm font-semibold text-fg-muted">
              {{ 'projects.detail.team' | transloco }}
            </dt>
            <dd class="mt-1">{{ team[locale()] }}</dd>
          </div>
        }
        <div>
          <dt class="text-sm font-semibold text-fg-muted">
            {{ 'projects.detail.period' | transloco }}
          </dt>
          <dd class="mt-1"><app-project-years [project]="project()" /></dd>
        </div>
        <div>
          <dt class="text-sm font-semibold text-fg-muted">{{ 'projects.stack' | transloco }}</dt>
          <dd class="mt-2">
            <ul class="flex flex-wrap gap-2">
              @for (technology of project().stack; track technology) {
                <li class="rounded-lg border border-border px-2 py-0.5 text-sm font-medium">
                  {{ technology }}
                </li>
              }
            </ul>
          </dd>
        </div>
      </dl>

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

      <div class="mt-16 max-w-3xl space-y-14">
        @for (section of sections(); track section.id; let index = $index) {
          <section appReveal [attr.aria-labelledby]="'section-' + section.id">
            <h2 [id]="'section-' + section.id" class="text-2xl font-bold tracking-tight">
              <span class="text-accent tabular-nums">0{{ index + 1 }}.</span>
              {{ 'projects.detail.sections.' + section.id | transloco }}
            </h2>
            <div class="markdown mt-4" [innerHTML]="section.html"></div>
          </section>
        }
      </div>

      @if (project().gallery.length > 0) {
        <section aria-labelledby="project-gallery" class="mt-16">
          <h2 appReveal id="project-gallery" class="text-2xl font-bold tracking-tight">
            {{ 'projects.detail.gallery' | transloco }}
          </h2>
          <ul class="mt-6 grid gap-6 sm:grid-cols-2">
            @for (image of project().gallery; track image.src) {
              <li appReveal>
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

      @if (adjacent().previous || adjacent().next) {
        <nav
          [attr.aria-label]="'projects.detail.adjacent' | transloco"
          class="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          @if (adjacent().previous; as previous) {
            <a
              [routerLink]="['/', locale(), 'projects', previous.slug]"
              class="rounded-lg p-2 hover:text-accent-hover"
            >
              <span class="block text-sm text-fg-muted">
                ← {{ 'projects.detail.previous' | transloco }}
              </span>
              <span class="font-semibold">{{ previous.title[locale()] }}</span>
            </a>
          }
          @if (adjacent().next; as next) {
            <a
              [routerLink]="['/', locale(), 'projects', next.slug]"
              class="rounded-lg p-2 text-right hover:text-accent-hover sm:col-start-2"
            >
              <span class="block text-sm text-fg-muted">
                {{ 'projects.detail.next' | transloco }} →
              </span>
              <span class="font-semibold">{{ next.title[locale()] }}</span>
            </a>
          }
        </nav>
      }
    </article>
  `,
})
export class ProjectDetailPage {
  /** The project of the `:slug` parameter, from the route resolver. */
  readonly project = input.required<Project>();
  /** The previous and next projects in display order, from the route resolver. */
  readonly adjacent = input<AdjacentProjects>({});

  private readonly localeService = inject(LocaleService);
  private readonly seo = inject(SeoService);
  private readonly site = inject(SITE_CONFIG);

  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });
  /** The sections the project has, in order, numbered by position. */
  protected readonly sections = computed(() => {
    const { sections } = this.project();
    const locale = this.locale();
    return CASE_STUDY_SECTIONS.flatMap((id) => {
      const body = sections[id];
      return body ? [{ id, html: renderMarkdown(body[locale]) }] : [];
    });
  });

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
