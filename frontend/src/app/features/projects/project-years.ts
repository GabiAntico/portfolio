import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Project } from '../../core/projects/project';

/** A project's years: "2024", "2024 – 2025" or "2023 – present". Renders inline content. */
@Component({
  selector: 'app-project-years',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <time [attr.datetime]="startYear()">{{ startYear() }}</time>
    @if (endYear() !== startYear()) {
      –
      @if (endYear(); as endYear) {
        <time [attr.datetime]="endYear">{{ endYear }}</time>
      } @else {
        {{ 'projects.present' | transloco }}
      }
    }
  `,
})
export class ProjectYears {
  readonly project = input.required<Pick<Project, 'startDate' | 'endDate'>>();

  protected readonly startYear = computed(() => this.project().startDate.slice(0, 4));
  protected readonly endYear = computed(() => this.project().endDate?.slice(0, 4));
}
