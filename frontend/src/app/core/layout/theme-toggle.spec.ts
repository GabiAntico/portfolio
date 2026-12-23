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
    root.removeAttribute('style');
    vi.restoreAllMocks();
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

  it('grows the new theme from its center to the farthest corner of the window', () => {
    const { button } = render();
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue(new DOMRect(280, 10, 40, 40));
    vi.spyOn(root, 'clientWidth', 'get').mockReturnValue(400);
    vi.spyOn(root, 'clientHeight', 'get').mockReturnValue(430);

    button.click();

    // Center at (300, 30); the farthest corner is the bottom left one, 300 × 400 away.
    expect(root.style.getPropertyValue('--reveal-x')).toBe('300px');
    expect(root.style.getPropertyValue('--reveal-y')).toBe('30px');
    expect(root.style.getPropertyValue('--reveal-radius')).toBe('500px');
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
