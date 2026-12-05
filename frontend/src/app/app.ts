import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageSwitcher } from './core/layout/language-switcher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LanguageSwitcher],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="mx-auto flex max-w-3xl justify-end px-4 py-4">
      <app-language-switcher />
    </header>
    <main>
      <router-outlet />
    </main>
  `,
})
export class App {}
