import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY } from './themes';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let systemListener: ((event: MediaQueryListEvent) => void) | undefined;
  let systemPrefersLight: boolean;
  const root = document.documentElement;

  beforeEach(() => {
    systemPrefersLight = false;
    systemListener = undefined;
    vi.stubGlobal('matchMedia', (query: string) => ({
      media: query,
      matches: systemPrefersLight,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) =>
        (systemListener = listener),
      removeEventListener: vi.fn(),
    }));
    localStorage.clear();
    delete root.dataset['theme'];
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const createService = () => TestBed.inject(ThemeService);
  const systemChangesTo = (light: boolean) =>
    systemListener?.({ matches: light } as MediaQueryListEvent);

  it('starts with the theme the inline script applied', () => {
    root.dataset['theme'] = 'light';

    expect(createService().theme()).toBe('light');
  });

  it('resolves and applies the theme when the inline script did not run', () => {
    systemPrefersLight = true;

    expect(createService().theme()).toBe('light');
    expect(root.dataset['theme']).toBe('light');
  });

  it('toggles the theme, applies it and saves the choice', () => {
    root.dataset['theme'] = 'dark';
    const service = createService();

    service.toggle();

    expect(service.theme()).toBe('light');
    expect(root.dataset['theme']).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('follows system changes while there is no explicit choice', () => {
    root.dataset['theme'] = 'dark';
    const service = createService();

    systemChangesTo(true);

    expect(service.theme()).toBe('light');
    expect(root.dataset['theme']).toBe('light');
  });

  it('ignores system changes after an explicit choice', () => {
    root.dataset['theme'] = 'dark';
    const service = createService();
    service.toggle();

    systemChangesTo(false);

    expect(service.theme()).toBe('light');
  });
});
