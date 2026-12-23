import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { Profile, PROFILE } from '../profile/profile';
import { ActiveSection } from './active-section';
import { NAV_ITEMS, NavItem } from './nav-items';
import { SiteHeader } from './site-header';

@Component({ template: '<app-site-header />', imports: [SiteHeader] })
class Page {}

const ITEMS: readonly NavItem[] = [
  { path: '', labelKey: 'home' },
  { path: 'projects', labelKey: 'projects' },
  { path: '', fragment: 'about', labelKey: 'about' },
];

describe('SiteHeader', () => {
  async function renderAt(
    url: string,
    lang: 'en' | 'es',
    navItems: readonly NavItem[] = ITEMS,
    section?: string,
    profile: Profile = { availableForWork: false, cv: {}, links: {} },
  ) {
    const activeSection = signal<string | undefined>(section);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: ':lang', component: Page },
          { path: ':lang/projects', component: Page },
          { path: ':lang/projects/:slug', component: Page },
        ]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: NAV_ITEMS, useValue: navItems },
        { provide: ActiveSection, useValue: { id: activeSection } },
        { provide: PROFILE, useValue: profile },
      ],
    });
    TestBed.inject(TranslocoService).setActiveLang(lang);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return { harness, header: harness.routeNativeElement!, activeSection };
  }

  const navLinks = (header: HTMLElement) => [
    ...header.querySelectorAll<HTMLAnchorElement>('nav#site-nav a'),
  ];
  const menuButton = (header: HTMLElement) =>
    header.querySelector<HTMLButtonElement>('button[aria-controls="site-nav"]')!;

  it('links the mark to the home page of the active locale, with the full name for screen readers', async () => {
    const { header } = await renderAt('/es', 'es');
    const brand = header.querySelector('header a')!;

    expect(brand.getAttribute('href')).toBe('/es');
    expect(brand.querySelector('[aria-hidden="true"]')!.textContent!.trim()).toBe('GA.');
    expect(brand.querySelector('.sr-only')!.textContent).toBe('Gabriel Antico');
  });

  it('shows the contact call to action, linked to the section in the active locale', async () => {
    const { header } = await renderAt('/en', 'en', [], undefined, {
      availableForWork: false,
      cv: {},
      links: { email: 'me@example.com' },
    });

    const contact = header.querySelector<HTMLAnchorElement>('a[href="/en#contact"]');
    expect(contact!.textContent!.trim()).toBe('shell.contact');
  });

  it('hides the contact call to action while the profile has no way to reach the owner', async () => {
    const { header } = await renderAt('/en', 'en', []);

    expect(header.querySelector('a[href="/en#contact"]')).toBeNull();
  });

  it('hides the navigation and the menu button while there are no entries', async () => {
    const { header } = await renderAt('/en', 'en', []);

    expect(header.querySelector('nav#site-nav')).toBeNull();
    expect(header.querySelector('button[aria-controls]')).toBeNull();
  });

  it('links each entry in the active locale, sections with a fragment', async () => {
    const { header } = await renderAt('/es', 'es');

    expect(navLinks(header).map((link) => link.getAttribute('href'))).toEqual([
      '/es',
      '/es/projects',
      '/es#about',
    ]);
  });

  it('marks the current page; the landing page entry only on the landing page', async () => {
    const { header } = await renderAt('/en/projects/aula', 'en');

    expect(navLinks(header).map((link) => link.getAttribute('aria-current'))).toEqual([
      null,
      'page',
      null,
    ]);
  });

  it('marks the landing page entry at the top and a section entry while it is in view', async () => {
    const current = async (section?: string) => {
      TestBed.resetTestingModule();
      const { header } = await renderAt('/en', 'en', ITEMS, section);
      return navLinks(header).map((link) => link.getAttribute('aria-current'));
    };

    expect(await current()).toEqual(['page', null, null]);
    expect(await current('about')).toEqual([null, null, 'true']);
  });

  it('slides one underline to the current entry and hides it while there is none', async () => {
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(50);
    vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.textContent!.trim() === 'about' ? 200 : 0;
    });
    const { harness, header, activeSection } = await renderAt('/en', 'en');
    const underline = header.querySelector<HTMLElement>('[data-underline]')!;
    expect(underline.style.transform).toBe('translateX(0px) scaleX(50)');

    activeSection.set('about');
    await harness.fixture.whenStable();
    expect(underline.style.transform).toBe('translateX(200px) scaleX(50)');
    expect(underline.style.opacity).toBe('1');

    activeSection.set('contact');
    await harness.fixture.whenStable();
    expect(underline.style.transform).toBe('translateX(200px) scaleX(50)');
    expect(underline.style.opacity).toBe('0');
    vi.restoreAllMocks();
  });

  it('opens and closes the drop-down menu with its button', async () => {
    const { harness, header } = await renderAt('/en', 'en');
    const nav = header.querySelector('nav#site-nav')!;
    expect(menuButton(header).getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList).toContain('hidden');

    menuButton(header).click();
    await harness.fixture.whenStable();
    expect(menuButton(header).getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList).not.toContain('hidden');

    menuButton(header).click();
    await harness.fixture.whenStable();
    expect(menuButton(header).getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the menu with Escape and returns focus to its button', async () => {
    const { harness, header } = await renderAt('/en', 'en');
    menuButton(header).click();
    await harness.fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await harness.fixture.whenStable();

    expect(menuButton(header).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton(header));
  });

  it('closes the menu after navigating', async () => {
    const { harness, header } = await renderAt('/en', 'en');
    menuButton(header).click();
    await harness.fixture.whenStable();

    // Same route with another parameter: the page, and so this header, is reused.
    await harness.navigateByUrl('/es');

    expect(menuButton(header).getAttribute('aria-expanded')).toBe('false');
  });
});
