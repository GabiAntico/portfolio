import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';

/** Summary of a project: cover, years, title, summary and technologies. */
@Component({
  selector: 'app-project-card',
  imports: [NgOptimizedImage, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-subtle"
    >
      <img
        [ngSrc]="project().coverImage.src"
        [width]="project().coverImage.width"
        [height]="project().coverImage.height"
        [alt]="project().coverImage.alt[locale()]"
        [priority]="priority()"
        class="h-auto w-full border-b border-border"
      />
      <div class="flex flex-1 flex-col gap-3 p-5">
        <p class="text-sm text-fg-muted">
          <time [attr.datetime]="startYear()">{{ startYear() }}</time>
          @if (endYear() !== startYear()) {
            –
            @if (endYear(); as endYear) {
              <time [attr.datetime]="endYear">{{ endYear }}</time>
            } @else {
              {{ 'projects.card.present' | transloco }}
            }
          }
        </p>
        <h2 class="text-xl font-bold tracking-tight">{{ project().title[locale()] }}</h2>
        <p class="text-fg-muted">{{ project().summary[locale()] }}</p>
        <ul
          [attr.aria-label]="'projects.card.stack' | transloco"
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

  protected readonly startYear = computed(() => this.project().startDate.slice(0, 4));
  protected readonly endYear = computed(() => this.project().endDate?.slice(0, 4));
}
