import { computed, Directive, inject, Injectable, input, signal } from '@angular/core';

/** The projects whose covers take part in the current page transition, by slug (D-055). */
@Injectable({ providedIn: 'root' })
export class MovingCovers {
  readonly slugs = signal<readonly string[]>([]);
}

/**
 * Marks the cover of a project, by slug, so a page transition moves it to its place in the other
 * page. It has a name only while it moves: the browser draws every named element above the page, so
 * the covers of the other projects would pass over it.
 */
@Directive({
  selector: '[appProjectCover]',
  host: { '[style.view-transition-name]': 'name()' },
})
export class ProjectCover {
  readonly slug = input.required<string>({ alias: 'appProjectCover' });
  private readonly moving = inject(MovingCovers);
  protected readonly name = computed(() =>
    this.moving.slugs().includes(this.slug()) ? `cover-${this.slug()}` : null,
  );
}
