import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  signal,
  viewChildren,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SpySection } from '../../core/layout/active-section';
import { Reveal } from '../../core/motion/reveal';

/** The five stages of the flow, in order; their texts live in `home.howIWork.stages.*`. */
export const STAGES = ['detect', 'design', 'build', 'validate', 'evolve'] as const;
/** The three principles under the flow; texts in `home.howIWork.principles.*`. */
export const PRINCIPLES = ['value', 'judgment', 'improvement'] as const;

/**
 * The landing page's "how I work" section, `#how-i-work` (D-046): a five-stage flow, three
 * principles and a short note on AI-assisted development. From `lg` the stages are tabs (ARIA tabs
 * pattern, the first one selected); below it every stage is listed with its text, so nothing
 * depends on an interaction.
 */
@Component({
  selector: 'app-how-i-work-section',
  imports: [TranslocoPipe, Reveal, SpySection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="how-i-work"
      appSpySection
      aria-labelledby="how-i-work-title"
      class="page-container border-t border-border py-16 sm:py-24"
    >
      <p appReveal class="text-sm font-semibold tracking-wider text-accent uppercase">
        {{ 'home.howIWork.eyebrow' | transloco }}
      </p>
      <h2
        appReveal
        id="how-i-work-title"
        class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {{ 'home.howIWork.title' | transloco }}
      </h2>
      <p appReveal class="mt-4 max-w-2xl text-lg text-fg-muted">
        {{ 'home.howIWork.intro' | transloco }}
      </p>

      <!-- Large screens: tabs. -->
      <div appReveal class="mt-12 hidden lg:block">
        <div class="relative">
          <!-- Behind the tabs, as wide as one of them: it slides to the selected one. -->
          <span
            aria-hidden="true"
            data-highlight
            class="absolute inset-y-0 left-0 w-[calc((100%-4*--spacing(3))/5)] rounded-lg bg-accent transition-transform duration-(--motion-base) ease-out-soft"
            [style.transform]="highlightPosition()"
          ></span>
          <div
            role="tablist"
            [attr.aria-label]="'home.howIWork.stagesLabel' | transloco"
            class="relative grid grid-cols-5 gap-3"
          >
            @for (stage of stages; track stage; let index = $index) {
              <button
                #tab
                type="button"
                role="tab"
                [id]="'stage-tab-' + stage"
                [attr.aria-selected]="selected() === index"
                [attr.aria-controls]="'stage-panel-' + stage"
                [tabIndex]="selected() === index ? 0 : -1"
                class="rounded-lg border px-4 py-3 text-left font-semibold transition-colors duration-(--motion-base)"
                [class]="
                  selected() === index
                    ? 'border-accent text-on-accent'
                    : 'border-border-strong bg-surface text-fg hover:border-accent'
                "
                (click)="select(index)"
                (keydown)="onTabKeydown($event)"
              >
                {{ 'home.howIWork.stages.' + stage + '.name' | transloco }}
              </button>
            }
          </div>
        </div>
        @for (stage of stages; track stage; let index = $index) {
          <div
            role="tabpanel"
            [id]="'stage-panel-' + stage"
            [attr.aria-labelledby]="'stage-tab-' + stage"
            [hidden]="selected() !== index"
            tabindex="0"
            class="mt-4 overflow-hidden rounded-xl border border-border bg-surface-subtle p-6"
          >
            <div [class]="slideFrom() ? 'animate-slide-in' : ''" [style.--slide-from]="slideFrom()">
              <p class="font-semibold text-accent">
                0{{ index + 1 }}. {{ 'home.howIWork.stages.' + stage + '.name' | transloco }}
              </p>
              <p class="mt-2 max-w-3xl">
                {{ 'home.howIWork.stages.' + stage + '.text' | transloco }}
              </p>
              <p class="mt-3 text-sm text-fg-muted">
                {{ 'home.howIWork.stages.' + stage + '.meta' | transloco }}
              </p>
            </div>
          </div>
        }
      </div>

      <!-- Small screens: every stage, in order. -->
      <ol class="mt-10 space-y-4 lg:hidden">
        @for (stage of stages; track stage; let index = $index) {
          <li appReveal class="rounded-xl border border-border bg-surface-subtle p-5">
            <p class="font-semibold text-accent">
              0{{ index + 1 }}. {{ 'home.howIWork.stages.' + stage + '.name' | transloco }}
            </p>
            <p class="mt-2">{{ 'home.howIWork.stages.' + stage + '.text' | transloco }}</p>
            <p class="mt-3 text-sm text-fg-muted">
              {{ 'home.howIWork.stages.' + stage + '.meta' | transloco }}
            </p>
          </li>
        }
      </ol>

      <ul class="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
        @for (principle of principles; track principle) {
          <li appReveal>
            <h3 class="font-bold">
              {{ 'home.howIWork.principles.' + principle + '.title' | transloco }}
            </h3>
            <p class="mt-2 text-fg-muted">
              {{ 'home.howIWork.principles.' + principle + '.text' | transloco }}
            </p>
          </li>
        }
      </ul>

      <div appReveal class="mt-12 max-w-3xl rounded-xl border border-border p-6">
        <h3 class="font-bold">{{ 'home.howIWork.ai.title' | transloco }}</h3>
        <p class="mt-2 text-fg-muted">{{ 'home.howIWork.ai.text' | transloco }}</p>
      </div>
    </section>
  `,
})
export class HowIWorkSection {
  protected readonly stages = STAGES;
  protected readonly principles = PRINCIPLES;
  /** Index of the selected stage tab. */
  protected readonly selected = signal(0);
  /** The highlight is as wide as a tab, so each step is its width plus the gap. */
  protected readonly highlightPosition = computed(
    () => `translateX(calc(${this.selected()} * (100% + var(--spacing) * 3)))`,
  );
  /** The side the text of a newly selected stage comes from; none until one is selected. */
  protected readonly slideFrom = signal<string | undefined>(undefined);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected select(index: number): void {
    if (index !== this.selected()) {
      this.slideFrom.set(index > this.selected() ? '1.5rem' : '-1.5rem');
      this.selected.set(index);
    }
  }

  /** Arrow keys, Home and End move between the tabs and select them (ARIA tabs pattern). */
  protected onTabKeydown(event: KeyboardEvent): void {
    const last = STAGES.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: this.selected() === last ? 0 : this.selected() + 1,
      ArrowLeft: this.selected() === 0 ? last : this.selected() - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) {
      return;
    }
    event.preventDefault();
    this.select(next);
    this.tabs()[next].nativeElement.focus();
  }
}
