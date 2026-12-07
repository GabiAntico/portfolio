import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LocaleService } from '../../core/i18n/locale.service';
import { DEFAULT_LOCALE, isLocale } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { AboutSection } from './about-section';
import { BackgroundSection } from './background-section';
import { ContactSection } from './contact-section';
import { Hero } from './hero';
import { HowIWorkSection } from './how-i-work-section';
import { ProjectsSection } from './projects-section';
import { StackSection } from './stack-section';

/** The landing page (D-043): its sections, in order. */
@Component({
  selector: 'app-home',
  imports: [
    Hero,
    ProjectsSection,
    HowIWorkSection,
    StackSection,
    BackgroundSection,
    AboutSection,
    ContactSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero [locale]="locale()" />
    <app-projects-section [projects]="projects()" [locale]="locale()" />
    <app-how-i-work-section />
    <app-stack-section [projects]="projects()" [locale]="locale()" />
    <app-background-section [locale]="locale()" />
    <app-about-section />
    <app-contact-section [locale]="locale()" />
  `,
})
export class Home {
  /** Every published project, from the route resolver. */
  readonly projects = input.required<readonly Project[]>();

  private readonly localeService = inject(LocaleService);
  protected readonly locale = computed(() => {
    const locale = this.localeService.locale();
    return isLocale(locale) ? locale : DEFAULT_LOCALE;
  });
}
