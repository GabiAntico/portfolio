import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SiteFooter } from './core/layout/site-footer';
import { SiteHeader } from './core/layout/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslocoPipe, SiteHeader, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // `top` is the target of the footer's "back to top" link (the sticky header cannot be).
  host: { id: 'top', class: 'flex min-h-dvh flex-col' },
  template: `
    <a
      href="#main"
      class="fixed top-4 left-4 z-50 rounded-lg bg-accent px-4 py-2 font-medium text-on-accent not-focus:sr-only"
      (click)="skipToContent($event)"
    >
      {{ 'shell.skipToContent' | transloco }}
    </a>
    <app-site-header />
    <main #main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /**
   * Moves focus to the main content. A plain `#main` link would not work: with `<base href="/">`
   * the browser resolves it to `/#main` and leaves the current page.
   */
  protected skipToContent(event: MouseEvent): void {
    event.preventDefault();
    const main = this.main().nativeElement;
    main.focus();
    main.scrollIntoView();
  }
}
