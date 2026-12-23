import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { ProjectCover } from '../../core/motion/project-cover';
import { Project } from '../../core/projects/project';
import { ProjectYears } from './project-years';

/**
 * Summary of a project: cover, years, title, summary and technologies. The title links to the
 * project, and the link covers the whole card so any part of it can be clicked.
 */
@Component({
  selector: 'app-project-card',
  imports: [
    NgOptimizedImage,
    NgTemplateOutlet,
    RouterLink,
    TranslocoPipe,
    ProjectCover,
    ProjectYears,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle transition-colors hover:border-border-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-focus"
    >
      <div [appProjectCover]="project().slug" class="overflow-hidden border-b border-border">
        <img
          [ngSrc]="project().coverImage.src"
          [width]="project().coverImage.width"
          [height]="project().coverImage.height"
          [alt]="project().coverImage.alt[locale()]"
          [priority]="priority()"
          class="h-auto w-full transition-transform duration-(--motion-slow) ease-out-soft motion-safe:group-hover:scale-103"
        />
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <p class="text-sm text-fg-muted"><app-project-years [project]="project()" /></p>
        <ng-template #titleLink>
          <a
            [routerLink]="['/', locale(), 'projects', project().slug]"
            class="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {{ project().title[locale()] }}
          </a>
        </ng-template>
        @if (headingLevel() === 3) {
          <h3 class="text-xl font-bold tracking-tight">
            <ng-container [ngTemplateOutlet]="titleLink" />
          </h3>
        } @else {
          <h2 class="text-xl font-bold tracking-tight">
            <ng-container [ngTemplateOutlet]="titleLink" />
          </h2>
        }
        <p class="text-fg-muted">{{ project().summary[locale()] }}</p>
        <ul
          [attr.aria-label]="'projects.stack' | transloco"
          class="mt-auto flex flex-wrap gap-2 pt-2"
        >
          @for (technology of project().stack; track technology) {
            <li
              class="rounded-lg border border-border px-2 py-0.5 text-xs font-medium text-fg-muted"
            >
              {{ technology }}
            </li>
          }
        </ul>
      </div>
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly locale = input.required<Locale>();
  /** Loads the cover eagerly; set it on the first card, which is usually the largest image. */
  readonly priority = input(false);
  /** Level of the title heading: 3 when the cards sit under a section heading (home page). */
  readonly headingLevel = input<2 | 3>(2);
}
