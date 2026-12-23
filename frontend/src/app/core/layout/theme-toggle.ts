import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ThemeService } from '../theme/theme.service';

/**
 * Switches between the dark and light themes.
 * Both icons are always rendered and CSS shows the one for the active theme (`light:` variant),
 * so the prerendered HTML, which is built with the default theme, shows the right icon from the
 * first paint and hydrates without changing its structure. The label follows the theme signal.
 */
@Component({
  selector: 'app-theme-toggle',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="rounded p-2 text-fg-muted hover:text-fg"
      [attr.aria-label]="label() | transloco"
      [title]="label() | transloco"
      (click)="themeService.toggle()"
    >
      <!-- Sun, shown in the dark theme: switches to the light theme -->
      <svg
        aria-hidden="true"
        class="size-5 light:hidden"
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
        class="hidden size-5 light:block"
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
  protected readonly themeService = inject(ThemeService);
  protected readonly label = computed(() =>
    this.themeService.theme() === 'dark' ? 'themeToggle.toLight' : 'themeToggle.toDark',
  );
}
