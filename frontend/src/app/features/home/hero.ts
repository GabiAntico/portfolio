import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Locale } from '../../core/i18n/locales';
import { cvFor, hasContact, PROFILE } from '../../core/profile/profile';

/** The four steps of the hero's visual, from problem to solution (D-044). */
const FLOW_STEPS = ['problem', 'design', 'build', 'solution'] as const;
/** When the first step of the visual appears, and the time from one step to the next (D-054). */
const FLOW_START_MS = 300;
const FLOW_STEP_MS = 250;

/**
 * The landing page's first section (D-044): greeting and role, value proposition, calls to action,
 * location and contact links, and a "problem → solution" visual on large screens.
 * Availability, the CV and each link render only when `profile.json` has them; without a CV but
 * with a contact link, the secondary call to action goes to the contact section (D-049).
 *
 * Its entrance is CSS only, so it does not wait for the app: the texts move but are readable from
 * the first paint, the actions fade in and the visual builds step by step (D-054).
 */
@Component({
  selector: 'app-hero',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="hero-title"
      class="page-container grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:py-32"
    >
      <div class="lg:col-span-7">
        <div class="animate-rise">
          @if (profile.availableForWork) {
            <p
              class="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-fg-muted"
            >
              <span aria-hidden="true" class="size-2 rounded-full bg-accent"></span>
              {{ 'home.hero.available' | transloco }}
            </p>
          }
          <p class="text-lg text-fg-muted">{{ 'home.hero.greeting' | transloco }}</p>
          <p class="mt-1 text-sm font-semibold tracking-wider text-accent uppercase">
            {{ 'home.hero.role' | transloco }}
          </p>
          <h1
            id="hero-title"
            class="mt-6 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {{ 'home.hero.title' | transloco }}
            <span class="text-accent">{{ 'home.hero.highlight' | transloco }}</span>
          </h1>
          <p class="mt-6 max-w-2xl text-lg text-fg-muted">
            {{ 'home.hero.description' | transloco }}
          </p>
        </div>

        <div class="mt-10 flex animate-reveal flex-wrap gap-4 [animation-delay:150ms]">
          <a
            [routerLink]="['/', locale()]"
            fragment="projects"
            class="inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            {{ 'home.hero.cta' | transloco }}
          </a>
          @if (cv(); as cv) {
            <a
              [href]="cv"
              download
              class="inline-flex items-center rounded-lg border border-border-strong px-5 py-3 font-semibold text-fg transition-colors hover:border-accent"
            >
              {{ 'home.hero.cv' | transloco }}
            </a>
          } @else if (hasContact) {
            <a
              [routerLink]="['/', locale()]"
              fragment="contact"
              class="inline-flex items-center rounded-lg border border-border-strong px-5 py-3 font-semibold text-fg transition-colors hover:border-accent"
            >
              {{ 'home.hero.contact' | transloco }}
            </a>
          }
        </div>

        <ul
          class="mt-10 flex animate-reveal flex-wrap gap-x-3 gap-y-2 text-sm text-fg-muted [animation-delay:250ms]"
        >
          <li>{{ 'home.hero.location' | transloco }}</li>
          @for (link of links(); track link.labelKey) {
            <li class="before:mr-3 before:content-['·']">
              <a
                [href]="link.href"
                class="rounded-lg underline-offset-4 hover:text-fg hover:underline"
              >
                {{ link.labelKey | transloco }}
              </a>
            </li>
          }
        </ul>
      </div>

      <div class="hidden lg:col-span-5 lg:block">
        <ol
          [attr.aria-label]="'home.hero.flow.label' | transloco"
          class="mx-auto flex max-w-xs flex-col items-stretch rounded-xl border border-border bg-surface-subtle p-8"
        >
          @for (step of flowSteps; track step; let index = $index, last = $last) {
            <li class="flex flex-col items-center">
              <span
                class="w-full animate-reveal rounded-lg border px-4 py-3 font-semibold"
                [class]="
                  last
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-border-strong bg-surface text-fg'
                "
                [style.animation-delay.ms]="flowStart + index * flowStep"
              >
                <span aria-hidden="true" class="mr-2 tabular-nums">0{{ index + 1 }}</span>
                {{ 'home.hero.flow.' + step | transloco }}
              </span>
              @if (!last) {
                <span
                  aria-hidden="true"
                  class="h-6 w-px origin-top animate-draw-down bg-border-strong"
                  [style.animation-delay.ms]="flowStart + (index + 0.6) * flowStep"
                ></span>
              }
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Hero {
  readonly locale = input.required<Locale>();

  protected readonly profile = inject(PROFILE);
  protected readonly flowSteps = FLOW_STEPS;
  protected readonly flowStart = FLOW_START_MS;
  protected readonly flowStep = FLOW_STEP_MS;
  protected readonly cv = computed(() => cvFor(this.profile, this.locale()));
  protected readonly hasContact = hasContact(this.profile);
  protected readonly links = computed(() => {
    const { email, github, linkedin } = this.profile.links;
    return [
      { labelKey: 'home.hero.links.github', href: github },
      { labelKey: 'home.hero.links.linkedin', href: linkedin },
      { labelKey: 'home.hero.links.email', href: email && `mailto:${email}` },
    ].filter((link): link is { labelKey: string; href: string } => Boolean(link.href));
  });
}
