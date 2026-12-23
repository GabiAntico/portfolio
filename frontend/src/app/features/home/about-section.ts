import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SpySection } from '../../core/layout/active-section';
import { Reveal } from '../../core/motion/reveal';

/** The paragraphs of the section's text; texts in `home.about.paragraphs.*`. */
export const ABOUT_PARAGRAPHS = ['origin', 'balance', 'mindset'] as const;
/** The four values; texts in `home.about.values.*`. */
export const VALUES = ['discipline', 'curiosity', 'responsibility', 'consistency'] as const;

/**
 * The landing page's "about me" section, `#about` (D-048). A typographic composition until the
 * owner's real photos exist: the heading beside the text, and four values below.
 */
@Component({
  selector: 'app-about-section',
  imports: [TranslocoPipe, Reveal, SpySection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="about"
      appSpySection
      aria-labelledby="about-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-5">
          <p appReveal class="text-sm font-semibold tracking-wider text-accent uppercase">
            {{ 'home.about.eyebrow' | transloco }}
          </p>
          <h2 appReveal id="about-title" class="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            {{ 'home.about.title' | transloco }}
          </h2>
        </div>
        <div class="space-y-5 text-lg lg:col-span-7">
          @for (paragraph of paragraphs; track paragraph; let first = $first) {
            <p appReveal [class]="first ? 'text-fg' : 'text-fg-muted'">
              {{ 'home.about.paragraphs.' + paragraph | transloco }}
            </p>
          }
        </div>
      </div>

      <ul class="mt-14 grid gap-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
        @for (value of values; track value) {
          <li appReveal>
            <h3 class="font-bold">{{ 'home.about.values.' + value + '.title' | transloco }}</h3>
            <p class="mt-2 text-fg-muted">
              {{ 'home.about.values.' + value + '.text' | transloco }}
            </p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class AboutSection {
  protected readonly paragraphs = ABOUT_PARAGRAPHS;
  protected readonly values = VALUES;
}
