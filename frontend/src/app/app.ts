import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageSwitcher } from './core/layout/language-switcher';
import { ThemeToggle } from './core/layout/theme-toggle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LanguageSwitcher, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="mx-auto flex max-w-3xl items-center justify-end gap-2 px-4 py-4">
      <app-language-switcher />
      <app-theme-toggle />
    </header>
    <main>
      <router-outlet />
    </main>
  `,
})
export class App {}
