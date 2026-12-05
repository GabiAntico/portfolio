import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../config/site-config';
import { LocaleService } from '../i18n/locale.service';
import { LanguageSwitcher } from './language-switcher';
import { NAV_ITEMS } from './nav-items';
import { ThemeToggle } from './theme-toggle';

/**
 * Site header: brand, primary navigation, language and theme.
 * On small screens the navigation wraps to its own row instead of hiding behind a menu button.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, TranslocoPipe, LanguageSwitcher, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="border-b border-border">
      <div class="page-container flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
        <a
          [routerLink]="['/', localeService.locale()]"
          routerLinkActive
          [routerLinkActiveOptions]="{ exact: true }"
          ariaCurrentWhenActive="page"
          class="mr-auto rounded-lg text-lg font-bold tracking-tight text-fg"
        >
          {{ site.name }}<span aria-hidden="true" class="text-accent">.</span>
        </a>

        @if (navItems.length > 0) {
          <nav
            [attr.aria-label]="'shell.nav.label' | transloco"
            class="order-last w-full sm:order-none sm:w-auto"
          >
            <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              @for (item of navItems; track item.path) {
                <li>
                  <a
                    [routerLink]="['/', localeService.locale(), item.path]"
                    routerLinkActive
                    ariaCurrentWhenActive="page"
                    class="rounded-lg text-fg-muted decoration-accent decoration-2 underline-offset-8 hover:text-fg aria-[current=page]:text-fg aria-[current=page]:underline"
                  >
                    {{ item.labelKey | transloco }}
                  </a>
                </li>
              }
            </ul>
          </nav>
        }

        <div class="flex items-center gap-2">
          <app-language-switcher />
          <app-theme-toggle />
        </div>
      </div>
    </header>
  `,
})
export class SiteHeader {
  protected readonly localeService = inject(LocaleService);
  protected readonly site = inject(SITE_CONFIG);
  protected readonly navItems = inject(NAV_ITEMS);
}
