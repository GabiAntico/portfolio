import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-home',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-24">
      <h1 class="text-4xl font-bold tracking-tight">{{ 'home.title' | transloco }}</h1>
      <p class="text-lg text-neutral-600">{{ 'home.subtitle' | transloco }}</p>
    </section>
  `,
})
export class Home {}
