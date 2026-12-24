import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ViewTransitions } from '../motion/view-transitions';
import { ThemeService } from '../theme/theme.service';

/**
 * Switches between the dark and light themes.
 * Both icons are always rendered and CSS shows the one for the active theme (`light:` variant),
 * so the prerendered HTML, which is built with the default theme, shows the right icon from the
 * first paint and hydrates without changing its structure. The label follows the theme signal.
 *
 * The new theme grows in a circle from the button while the icons turn into each other (D-053).
 */
@Component({
  selector: 'app-theme-toggle',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="grid rounded p-2 text-fg-muted transition-colors hover:text-fg"
      [attr.aria-label]="label() | transloco"
      [title]="label() | transloco"
      #button
      (click)="toggle(button)"
    >
      <!-- Sun, shown in the dark theme: switches to the light theme -->
      <svg
        aria-hidden="true"
        class="col-start-1 row-start-1 size-5 transition-[opacity,rotate,scale] duration-(--motion-slow) ease-out-soft light:scale-50 light:rotate-90 light:opacity-0"
        data-icon="sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        />
      </svg>
      <!-- Moon, shown in the light theme: switches to the dark theme -->
      <svg
        aria-hidden="true"
        class="col-start-1 row-start-1 size-5 scale-50 -rotate-90 opacity-0 transition-[opacity,rotate,scale] duration-(--motion-slow) ease-out-soft light:scale-100 light:rotate-0 light:opacity-100"
        data-icon="moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
      </svg>
    </button>
  `,
})
export class ThemeToggle {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly transitions = inject(ViewTransitions);
  private readonly themeService = inject(ThemeService);
  protected readonly label = computed(() =>
    this.themeService.theme() === 'dark' ? 'themeToggle.toLight' : 'themeToggle.toDark',
  );

  protected toggle(button: HTMLElement): void {
    this.setRevealOrigin(button);
    void this.transitions.run('theme', () => this.themeService.toggle());
  }

  /** The circle starts at the button's center and has to reach the farthest corner of the window. */
  private setRevealOrigin(button: HTMLElement): void {
    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const { clientWidth, clientHeight, style } = this.root;
    const radius = Math.hypot(Math.max(x, clientWidth - x), Math.max(y, clientHeight - y));
    style.setProperty('--reveal-x', `${x}px`);
    style.setProperty('--reveal-y', `${y}px`);
    style.setProperty('--reveal-radius', `${radius}px`);
  }
}
