import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withInMemoryScrolling } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTransloco } from '@jsverse/transloco';
import { localeGuard } from '../i18n/locale.guard';
import { BundledTranslocoLoader } from '../i18n/transloco-loader';
import { LocaleService } from '../i18n/locale.service';
import { ViewTransitions } from '../motion/view-transitions';
import { LanguageSwitcher } from './language-switcher';

@Component({ imports: [LanguageSwitcher], template: '<app-language-switcher />' })
class Page {}

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: ':lang', canMatch: [localeGuard], component: Page }],
          withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
        ),
        provideTransloco({
          config: { availableLangs: ['en', 'es'], defaultLang: 'en', reRenderOnLangChange: true },
          loader: BundledTranslocoLoader,
        }),
      ],
    });
  });

  async function render() {
    const harness = await RouterTestingHarness.create('/es');
    const element = harness.routeNativeElement!;
    return {
      harness,
      link: (locale: string) => element.querySelector<HTMLElement>(`a[hreflang="${locale}"]`)!,
      highlight: element.querySelector<HTMLElement>('[data-highlight]')!,
    };
  }

  it('puts the highlight behind the active locale', async () => {
    const { link, highlight } = await render();

    expect(link('es').getAttribute('aria-current')).toBe('true');
    expect(highlight.style.transform).toBe('translateX(100%)');
  });

  it('switches the locale and moves the highlight, without scrolling the page', async () => {
    const { harness, link, highlight } = await render();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl');

    link('en').click();
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/en'));
    await harness.fixture.whenStable();

    expect(link('en').getAttribute('aria-current')).toBe('true');
    expect(highlight.style.transform).toBe('translateX(0%)');
    expect(navigate).toHaveBeenCalledWith('/en', { scroll: 'manual' });
  });

  it('opens the other page with a full load when its translations cannot be loaded', async () => {
    const { link } = await render();
    const localeService = TestBed.inject(LocaleService);
    vi.spyOn(localeService, 'preload').mockRejectedValue(new Error('offline'));
    const openIn = vi.spyOn(localeService, 'openIn').mockReturnValue();

    link('en').click();

    await vi.waitFor(() => expect(openIn).toHaveBeenCalledWith('en'));
    expect(TestBed.inject(Router).url).toBe('/es');
  });

  it('does nothing when the active locale is chosen again', async () => {
    const { link } = await render();
    const run = vi.spyOn(TestBed.inject(ViewTransitions), 'run');

    link('es').click();

    expect(run).not.toHaveBeenCalled();
  });
});
