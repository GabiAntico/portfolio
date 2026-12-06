import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';

/**
 * Shown for unknown URLs. Prerendered as `/<lang>/404.html` (and `/404.html` in the default
 * locale), which Cloudflare Pages serves for any missing page below it (D-041).
 */
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-container py-24 sm:py-32">
      <p class="text-sm font-semibold text-accent">404</p>
      <h1 class="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        {{ 'notFound.title' | transloco }}
      </h1>
      <p class="mt-6 max-w-2xl text-lg text-fg-muted">{{ 'notFound.message' | transloco }}</p>
      <div class="mt-10 flex flex-wrap gap-4">
        <a
          [routerLink]="['/', locale()]"
          class="inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
        >
          {{ 'notFound.home' | transloco }}
        </a>
        <a
          [routerLink]="['/', locale()]"
          fragment="projects"
          class="inline-flex items-center rounded-lg border border-border-strong px-5 py-3 font-semibold text-fg transition-colors hover:border-accent"
        >
          {{ 'notFound.projects' | transloco }}
        </a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  private readonly localeService = inject(LocaleService);
  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });
}
