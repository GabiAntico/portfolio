import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../config/site-config';
import { LocaleService } from '../i18n/locale.service';

/** Site footer: name, role and location, the site's source code and a link back to the top (D-043). */
@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-border">
      <div
        class="page-container flex flex-col gap-6 py-10 text-sm text-fg-muted sm:flex-row sm:items-end sm:justify-between"
      >
        <div class="space-y-1">
          <p class="font-semibold text-fg">
            {{ site.name }} · {{ 'shell.footer.role' | transloco }}
          </p>
          <p>{{ 'shell.footer.location' | transloco }}</p>
          <!-- The year is set when the site is built; every release rebuilds it. -->
          <p>© {{ year }} {{ site.name }}</p>
        </div>
        <ul class="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a
              [href]="site.repositoryUrl"
              class="rounded-lg underline-offset-4 hover:text-fg hover:underline"
            >
              {{ 'shell.footer.source' | transloco }}
            </a>
          </li>
          <li>
            <a
              [routerLink]="['/', localeService.locale()]"
              fragment="top"
              class="rounded-lg underline-offset-4 hover:text-fg hover:underline"
            >
              {{ 'shell.footer.backToTop' | transloco }}<span aria-hidden="true"> ↑</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly localeService = inject(LocaleService);
  protected readonly site = inject(SITE_CONFIG);
  protected readonly year = new Date().getFullYear();
}
