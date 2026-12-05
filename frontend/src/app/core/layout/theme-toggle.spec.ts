import { TestBed } from '@angular/core/testing';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  const root = document.documentElement;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [ThemeToggle],
      providers: [provideTransloco({ config: { availableLangs: ['en'], defaultLang: 'en' } })],
    });
    TestBed.inject(TranslocoService).setTranslation(
      { themeToggle: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' } },
      'en',
    );
  });

  afterEach(() => {
    delete root.dataset['theme'];
  });

  function render() {
    const fixture = TestBed.createComponent(ThemeToggle);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    return {
      button: element.querySelector('button')!,
      icons: [...element.querySelectorAll('svg')].map((svg) => svg.dataset['icon']),
    };
  }

  it.each(['dark', 'light'])(
    'renders both icons in the %s theme, so hydration never changes the structure',
    (theme) => {
      root.dataset['theme'] = theme;

      expect(render().icons).toEqual(['sun', 'moon']);
    },
  );

  it('names the action for the light theme the inline script applied', () => {
    root.dataset['theme'] = 'light';

    expect(render().button.getAttribute('aria-label')).toBe('Switch to dark theme');
  });

  it('switches the theme and updates its label on click', async () => {
    root.dataset['theme'] = 'dark';
    const fixture = TestBed.createComponent(ThemeToggle);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Switch to light theme');

    button.click();
    await fixture.whenStable();

    expect(root.dataset['theme']).toBe('light');
    expect(button.getAttribute('aria-label')).toBe('Switch to dark theme');
  });
});
