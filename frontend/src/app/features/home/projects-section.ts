import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SpySection } from '../../core/layout/active-section';
import { ProjectCover } from '../../core/motion/project-cover';
import { Reveal } from '../../core/motion/reveal';
import { Locale } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { ProjectCard } from '../projects/project-card';
import { landingProjects } from './landing-projects';

/**
 * The landing page's projects section, `#projects` (D-045): the main projects as editorial
 * blocks that alternate image and text from `lg`, then the others as a grid of cards. As in the
 * cards, the link covers the whole block; it stays above the cover, which the zoom brings forward.
 */
@Component({
  selector: 'app-projects-section',
  imports: [
    NgOptimizedImage,
    RouterLink,
    TranslocoPipe,
    ProjectCard,
    ProjectCover,
    Reveal,
    SpySection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="projects"
      appSpySection
      aria-labelledby="projects-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <p appReveal class="text-sm font-semibold tracking-wider text-accent uppercase">
        {{ 'home.projects.eyebrow' | transloco }}
      </p>
      <h2 appReveal id="projects-title" class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {{ 'home.projects.title' | transloco }}
      </h2>
      <p appReveal class="mt-4 max-w-2xl text-lg text-fg-muted">
        {{ 'home.projects.intro' | transloco }}
      </p>

      @if (groups().main.length === 0 && groups().others.length === 0) {
        <p class="mt-12 rounded-xl border border-border bg-surface-subtle p-8 text-fg-muted">
          {{ 'home.projects.empty' | transloco }}
        </p>
      }

      @for (project of groups().main; track project.id; let odd = $odd) {
        <article
          class="group relative mt-16 grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          [attr.aria-labelledby]="'project-' + project.slug"
        >
          <!-- The text comes first in the DOM; from lg every second block shows the image first. -->
          <div appReveal [class]="odd ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-last'">
            <p class="text-sm font-semibold tracking-wider text-accent uppercase">
              {{ 'home.projects.featured' | transloco }}
            </p>
            <h3
              [id]="'project-' + project.slug"
              class="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {{ project.title[locale()] }}
            </h3>
            <p class="mt-4 text-fg-muted">{{ project.summary[locale()] }}</p>
            <ul [attr.aria-label]="'projects.stack' | transloco" class="mt-6 flex flex-wrap gap-2">
              @for (technology of project.stack.slice(0, 5); track technology) {
                <li
                  class="rounded-lg border border-border px-2 py-0.5 text-xs font-medium text-fg-muted"
                >
                  {{ technology }}
                </li>
              }
            </ul>
            <a
              [routerLink]="['/', locale(), 'projects', project.slug]"
              class="mt-8 inline-flex items-center gap-2 rounded-lg font-semibold text-accent underline-offset-4 group-hover:text-accent-hover group-hover:underline after:absolute after:inset-0 after:z-10"
            >
              {{ 'home.projects.explore' | transloco }}
              <span class="sr-only">: {{ project.title[locale()] }}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div
            appReveal
            [appProjectCover]="project.slug"
            class="overflow-hidden rounded-xl border border-border lg:col-span-7"
          >
            <img
              [ngSrc]="project.coverImage.src"
              [width]="project.coverImage.width"
              [height]="project.coverImage.height"
              [alt]="project.coverImage.alt[locale()]"
              class="h-auto w-full transition-transform duration-(--motion-slow) ease-out-soft motion-safe:group-hover:scale-103"
            />
          </div>
        </article>
      }

      @if (groups().others.length > 0) {
        <ul class="mt-16 grid gap-6 sm:grid-cols-2">
          @for (project of groups().others; track project.id) {
            <li appReveal>
              <app-project-card [project]="project" [locale]="locale()" [headingLevel]="3" />
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class ProjectsSection {
  /** Every published project, in display order. */
  readonly projects = input.required<readonly Project[]>();
  readonly locale = input.required<Locale>();

  protected readonly groups = computed(() => landingProjects(this.projects()));
}
