import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../config/site-config';

@Component({
  selector: 'app-site-footer',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-border">
      <div
        class="page-container flex flex-col gap-2 py-8 text-sm text-fg-muted sm:flex-row sm:justify-between"
      >
        <!-- The year is set when the site is built; every release rebuilds it. -->
        <p>© {{ year }} {{ site.name }}</p>
        <a
          [href]="site.repositoryUrl"
          class="rounded-lg underline-offset-4 hover:text-fg hover:underline"
        >
          {{ 'shell.footer.source' | transloco }}
        </a>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly site = inject(SITE_CONFIG);
  protected readonly year = new Date().getFullYear();
}
