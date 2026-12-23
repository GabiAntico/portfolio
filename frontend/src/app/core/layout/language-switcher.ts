import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocaleService } from '../i18n/locale.service';
import { LOCALES, Locale } from '../i18n/locales';
import { ViewTransitions } from '../motion/view-transitions';

/**
 * Links to the current page in every locale. The highlight is one element behind the links, so it
 * slides to the chosen one while the page's texts cross-fade (D-053).
 */
@Component({
  selector: 'app-language-switcher',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      [attr.aria-label]="'languageSwitcher.label' | transloco"
      class="relative grid auto-cols-fr grid-flow-col text-center text-sm"
    >
      <span
        aria-hidden="true"
        data-highlight
        class="absolute inset-y-0 left-0 rounded bg-accent transition-transform duration-(--motion-base) ease-out-soft"
        [style.width.%]="100 / locales.length"
        [style.transform]="highlightPosition()"
      ></span>
      @for (locale of locales; track locale) {
        <a
          [href]="localeService.localizedUrls()[locale]"
          [attr.hreflang]="locale"
          [attr.aria-current]="locale === localeService.locale() ? 'true' : null"
          class="relative rounded px-2.5 py-1 text-fg-muted uppercase transition-colors duration-(--motion-base) hover:text-fg aria-[current=true]:text-on-accent"
          (click)="switchTo($event, locale)"
        >
          {{ locale }}
        </a>
      }
    </nav>
  `,
})
export class LanguageSwitcher {
  protected readonly localeService = inject(LocaleService);
  private readonly transitions = inject(ViewTransitions);
  protected readonly locales = LOCALES;
  protected readonly highlightPosition = computed(() => {
    const index = this.locales.findIndex((locale) => locale === this.localeService.locale());
    return `translateX(${Math.max(index, 0) * 100}%)`;
  });

  protected async switchTo(event: MouseEvent, locale: Locale): Promise<void> {
    event.preventDefault();
    if (locale === this.localeService.locale()) {
      return;
    }
    // The page is still while a transition waits for its update: load the texts before it starts.
    try {
      await this.localeService.preload(locale);
    } catch {
      // Offline, or a new version of the site replaced the file: the other page brings its own.
      this.localeService.openIn(locale);
      return;
    }
    await this.transitions.run('language', () => this.localeService.switchTo(locale));
  }
}
