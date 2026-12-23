import { ViewportScroller } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { filter, map } from 'rxjs';
import { SITE_CONFIG } from '../config/site-config';
import { LocaleService } from '../i18n/locale.service';
import { isLocale } from '../i18n/locales';
import { hasContact, PROFILE } from '../profile/profile';
import { ActiveSection } from './active-section';
import { LanguageSwitcher } from './language-switcher';
import { isNavItemActive, NAV_ITEMS, NavItem } from './nav-items';
import { ThemeToggle } from './theme-toggle';

/**
 * Sticky site header: mark, primary navigation, language and theme (D-043). From `lg` the
 * navigation is a row; below it, a menu button opens it as a drop-down panel, which closes on
 * navigation and with Escape.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, TranslocoPipe, LanguageSwitcher, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The host sticks, not the <header>: a sticky element only moves inside its parent, and the
  // host is exactly as tall as the header.
  host: { class: 'sticky top-0 z-40', '(document:keydown.escape)': 'closeMenu(true)' },
  template: `
    <header #header class="border-b border-border bg-background/90 backdrop-blur-sm">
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
            class="absolute inset-x-0 top-full border-b border-border bg-background lg:relative lg:top-auto lg:mr-auto lg:block lg:border-0 lg:bg-transparent"
            [class.hidden]="!menuOpen()"
          >
            <ul
              class="flex flex-col px-4 py-2 text-sm font-medium sm:px-6 lg:flex-row lg:gap-6 lg:p-0"
            >
              @for (link of links(); track link.item.labelKey) {
                <li>
                  <a
                    #navLink
                    [routerLink]="link.commands"
                    [fragment]="link.item.fragment"
                    [attr.aria-current]="link.current"
                    [attr.data-active]="link.current ? '' : null"
                    class="block rounded-lg py-3 text-fg-muted decoration-accent decoration-2 underline-offset-8 hover:text-fg data-active:text-fg data-active:underline lg:py-0"
                    [class]="underline() ? 'lg:decoration-transparent' : ''"
                    (click)="closeMenu()"
                  >
                    {{ link.item.labelKey | transloco }}
                  </a>
                </li>
              }
            </ul>
            <!-- One line for every entry, so it slides between them. Until it is measured, and in
                 the drop-down menu, the current entry has its own underline. -->
            @if (underline(); as line) {
              <span
                aria-hidden="true"
                data-underline
                class="absolute top-full left-0 mt-[3px] hidden h-0.5 w-px origin-left bg-accent transition-[transform,opacity] duration-(--motion-base) ease-out-soft lg:block"
                [style.transform]="'translateX(' + line.left + 'px) scaleX(' + line.width + ')'"
                [style.opacity]="line.visible ? 1 : 0"
              ></span>
            }
          </nav>
        }

        <div class="flex items-center gap-2">
          @if (hasContact) {
            <a
              [routerLink]="['/', localeService.locale()]"
              fragment="contact"
              class="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              (click)="closeMenu()"
            >
              {{ 'shell.contact' | transloco }}
            </a>
          }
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
  /** The "contact" call to action shows only when there is a way to reach the owner (D-049). */
  protected readonly hasContact = hasContact(inject(PROFILE));
  protected readonly navItems = inject(NAV_ITEMS);
  private readonly router = inject(Router);
  private readonly activeSection = inject(ActiveSection);
  /** The current page inside the locale, without slashes: `''`, `projects/aula`. */
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => pageOf(event.urlAfterRedirects)),
    ),
    { initialValue: pageOf(this.router.url) },
  );
  protected readonly links = computed(() => {
    const locale = this.localeService.locale();
    const path = this.path();
    const section = this.activeSection.id();
    return this.navItems.map((item: NavItem) => ({
      item,
      commands: item.path ? ['/', locale, item.path] : ['/', locale],
      // A page is the `page`; a landing-page section is a place within it.
      current: isNavItemActive(item, path, section) ? (item.fragment ? 'true' : 'page') : null,
    }));
  });
  protected readonly menuOpen = signal(false);
  /** Where the navigation's underline is; it stays there, hidden, while no entry is current. */
  protected readonly underline = signal<Underline | undefined>(undefined);
  private readonly navLinks = viewChildren<ElementRef<HTMLElement>>('navLink');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');

  constructor() {
    // `#section` links scroll the section below the sticky header, not under it.
    const scroller = inject(ViewportScroller);
    afterNextRender(() => scroller.setOffset(() => [0, this.header().nativeElement.offsetHeight]));
    afterRenderEffect(() => this.placeUnderline());
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // The entries change size with the window and when the font loads.
      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(() => this.placeUnderline());
        this.navLinks().forEach((link) => observer.observe(link.nativeElement));
        destroyRef.onDestroy(() => observer.disconnect());
      }
    });
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(destroyRef),
      )
      .subscribe(() => this.closeMenu());
  }

  private placeUnderline(): void {
    const index = this.links().findIndex((link) => link.current);
    const link = this.navLinks()[index]?.nativeElement;
    this.underline.update((line) =>
      link
        ? { left: link.offsetLeft, width: link.offsetWidth, visible: true }
        : line && { ...line, visible: false },
    );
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

interface Underline {
  readonly left: number;
  readonly width: number;
  readonly visible: boolean;
}

function pageOf(url: string): string {
  const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
  return (isLocale(segments[0]) ? segments.slice(1) : segments).join('/');
}
