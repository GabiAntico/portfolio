import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { SpySection } from '../../core/layout/active-section';
import { Reveal } from '../../core/motion/reveal';
import { cvFor, PROFILE } from '../../core/profile/profile';

/** A contact action: the first one is the primary call to action. */
interface ContactAction {
  readonly labelKey: string;
  readonly href: string;
  readonly download?: boolean;
}

/**
 * The landing page's closing section, `#contact` (D-049): an invitation and the ways to reach the
 * owner. Email ("write to me", the primary action), LinkedIn, GitHub and the CV render only when
 * `profile.json` has them; with none, the section is the message alone.
 */
@Component({
  selector: 'app-contact-section',
  imports: [TranslocoPipe, Reveal, SpySection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="contact"
      appSpySection
      aria-labelledby="contact-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <div
        appReveal
        class="grid gap-10 rounded-2xl border border-border bg-surface-subtle p-8 sm:p-12 lg:grid-cols-12 lg:items-center"
      >
        <div class="lg:col-span-7">
          <p class="text-sm font-semibold tracking-wider text-accent uppercase">
            {{ 'home.contact.eyebrow' | transloco }}
          </p>
          <h2 id="contact-title" class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {{ 'home.contact.title' | transloco }}
          </h2>
          <p class="mt-4 max-w-2xl text-lg text-fg-muted">
            {{ 'home.contact.text' | transloco }}
          </p>
        </div>
        @if (actions().length > 0) {
          <ul class="flex flex-col gap-3 lg:col-span-5">
            @for (action of actions(); track action.labelKey; let first = $first) {
              <li>
                <a
                  [href]="action.href"
                  [attr.download]="action.download ? '' : null"
                  class="flex items-center justify-center rounded-lg px-5 py-3 font-semibold transition-colors"
                  [class]="
                    first
                      ? 'bg-accent text-on-accent hover:bg-accent-hover'
                      : 'border border-border-strong text-fg hover:border-accent'
                  "
                >
                  {{ action.labelKey | transloco }}
                </a>
              </li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class ContactSection {
  readonly locale = input.required<Locale>();

  private readonly profile = inject(PROFILE);
  protected readonly actions = computed(() => {
    const { email, linkedin, github } = this.profile.links;
    const cv = cvFor(this.profile, this.locale());
    const actions: (ContactAction | false | undefined)[] = [
      email !== undefined && { labelKey: 'home.contact.email', href: `mailto:${email}` },
      linkedin !== undefined && { labelKey: 'home.contact.linkedin', href: linkedin },
      github !== undefined && { labelKey: 'home.contact.github', href: github },
      cv !== undefined && { labelKey: 'home.contact.cv', href: cv, download: true },
    ];
    return actions.filter((action): action is ContactAction => Boolean(action));
  });
}
