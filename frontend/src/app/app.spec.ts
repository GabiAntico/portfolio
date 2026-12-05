import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    }).compileComponents();
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the header, the main landmark and the footer', async () => {
    const app = await render();

    expect(app.querySelector('header')).not.toBeNull();
    expect(app.querySelector('main#main')).not.toBeNull();
    expect(app.querySelector('footer')).not.toBeNull();
  });

  it('renders a link for each locale', async () => {
    const app = await render();
    const links = app.querySelectorAll('app-language-switcher a');

    expect(Array.from(links).map((link) => link.getAttribute('hreflang'))).toEqual(['en', 'es']);
  });

  it('moves focus to the main content from the skip link, without leaving the page', async () => {
    const app = await render();
    const main = app.querySelector<HTMLElement>('main')!;
    main.scrollIntoView = vi.fn();
    const skipLink = app.querySelector<HTMLAnchorElement>('a[href="#main"]')!;

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    skipLink.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(main);
    expect(main.scrollIntoView).toHaveBeenCalled();
  });
});
