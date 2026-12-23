import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocaleService } from '../i18n/locale.service';
import { LOCALES, Locale } from '../i18n/locales';

@Component({
  selector: 'app-language-switcher',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="'languageSwitcher.label' | transloco" class="flex gap-2 text-sm">
      @for (locale of locales; track locale) {
        <a
          [href]="localeService.localizedUrls()[locale]"
          [attr.hreflang]="locale"
          [attr.aria-current]="locale === localeService.locale() ? 'true' : null"
          class="rounded px-2 py-1 uppercase text-fg-muted hover:text-fg aria-[current=true]:bg-accent aria-[current=true]:text-on-accent"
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
  protected readonly locales = LOCALES;

  protected switchTo(event: MouseEvent, locale: Locale): void {
    event.preventDefault();
    void this.localeService.switchTo(locale);
  }
}
