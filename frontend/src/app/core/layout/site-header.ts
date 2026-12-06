import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  IsActiveMatchOptions,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { filter } from 'rxjs';
import { SITE_CONFIG } from '../config/site-config';
import { LocaleService } from '../i18n/locale.service';
import { LanguageSwitcher } from './language-switcher';
import { NAV_ITEMS, NavItem } from './nav-items';
import { ThemeToggle } from './theme-toggle';

const EXACT: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'ignored',
  fragment: 'ignored',
  matrixParams: 'ignored',
};
const SUBSET: IsActiveMatchOptions = { ...EXACT, paths: 'subset' };

/**
 * Sticky site header: mark, primary navigation, language and theme (D-043). From `lg` the
 * navigation is a row; below it, a menu button opens it as a drop-down panel, which closes on
 * navigation and with Escape.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, TranslocoPipe, LanguageSwitcher, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeMenu(true)' },
  template: `
    <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div class="page-container relative flex h-16 items-center gap-8">
        <a
          [routerLink]="['/', localeService.locale()]"
          class="mr-auto rounded-lg text-xl font-extrabold tracking-tight text-fg lg:mr-0"
        >
          <span aria-hidden="true">{{ site.shortName }}<span class="text-accent">.</span></span>
          <span class="sr-only">{{ site.name }}</span>
        </a>

        @if (navItems.length > 0) {
          <nav
            id="site-nav"
            [attr.aria-label]="'shell.nav.label' | transloco"
            class="absolute inset-x-0 top-full border-b border-border bg-background lg:static lg:mr-auto lg:block lg:border-0 lg:bg-transparent"
            [class.hidden]="!menuOpen()"
          >
            <ul
              class="flex flex-col px-4 py-2 text-sm font-medium sm:px-6 lg:flex-row lg:gap-6 lg:p-0"
            >
              @for (link of links(); track link.item.labelKey) {
                <li>
                  <a
                    [routerLink]="link.commands"
                    [fragment]="link.item.fragment"
                    routerLinkActive
                    [routerLinkActiveOptions]="link.item.path === '' ? exact : subset"
                    ariaCurrentWhenActive="page"
                    class="block rounded-lg py-3 text-fg-muted decoration-accent decoration-2 underline-offset-8 hover:text-fg aria-[current=page]:text-fg aria-[current=page]:underline lg:py-0"
                    (click)="closeMenu()"
                  >
                    {{ link.item.labelKey | transloco }}
                  </a>
                </li>
              }
            </ul>
          </nav>
        }

        <div class="flex items-center gap-2">
          <app-language-switcher />
          <app-theme-toggle />
          @if (navItems.length > 0) {
            <button
              #menuButton
              type="button"
              class="rounded p-2 text-fg-muted hover:text-fg lg:hidden"
              aria-controls="site-nav"
              [attr.aria-expanded]="menuOpen()"
              [attr.aria-label]="(menuOpen() ? 'shell.menu.close' : 'shell.menu.open') | transloco"
              (click)="menuOpen.set(!menuOpen())"
            >
              <svg
                aria-hidden="true"
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                @if (menuOpen()) {
                  <path d="M6 6l12 12M18 6L6 18" />
                } @else {
                  <path d="M4 7h16M4 12h16M4 17h16" />
                }
              </svg>
            </button>
          }
        </div>
      </div>
    </header>
  `,
})
export class SiteHeader {
  protected readonly localeService = inject(LocaleService);
  protected readonly site = inject(SITE_CONFIG);
  protected readonly navItems = inject(NAV_ITEMS);
  protected readonly exact = EXACT;
  protected readonly subset = SUBSET;
  protected readonly links = computed(() => {
    const locale = this.localeService.locale();
    return this.navItems.map((item: NavItem) => ({
      item,
      commands: item.path ? ['/', locale, item.path] : ['/', locale],
    }));
  });
  protected readonly menuOpen = signal(false);
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.closeMenu());
  }

  /** Closes the drop-down menu; with `returnFocus`, moves focus back to its button (Escape). */
  protected closeMenu(returnFocus = false): void {
    if (!this.menuOpen()) {
      return;
    }
    this.menuOpen.set(false);
    if (returnFocus) {
      this.menuButton()?.nativeElement.focus();
    }
  }
}
