import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { BACKGROUND, BackgroundEntry } from '../../core/profile/background';
import { BackgroundSection } from './background-section';

const text = (value: string) => ({ en: value, es: `${value} (es)` });

const ENTRIES: BackgroundEntry[] = [
  {
    id: 'projects',
    kind: 'projects',
    title: text('Software development'),
    description: text('Projects'),
    startDate: '2024-03-01',
  },
  {
    id: 'degree',
    kind: 'education',
    title: text('Degree'),
    subtitle: text('University'),
    description: text('Studies'),
  },
];

describe('BackgroundSection', () => {
  async function render(entries: BackgroundEntry[] = ENTRIES) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: BACKGROUND, useValue: entries },
      ],
    });
    const fixture = TestBed.createComponent(BackgroundSection);
    fixture.componentRef.setInput('locale', 'es');
    await fixture.whenStable();
    const items = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        'section#background ol > li',
      ),
    ];
    return { items };
  }

  it('lists the entries in order with their kind, texts in the locale and dates when known', async () => {
    const { items } = await render();

    expect(items.map((item) => item.querySelector('h3')!.textContent!.trim())).toEqual([
      'Software development (es)',
      'Degree (es)',
    ]);
    expect(items[0].textContent).toContain('home.background.kinds.projects');
    expect(items[0].querySelector('time')!.getAttribute('datetime')).toBe('2024');
    expect(items[1].querySelector('time')).toBeNull();
    expect(items[1].textContent).toContain('University (es)');
  });

  it('links only the projects entry to the projects section', async () => {
    const { items } = await render();

    expect(items[0].querySelector('a')!.getAttribute('href')).toBe('/es#projects');
    expect(items[1].querySelector('a')).toBeNull();
  });

  it('leaves out the date column while no entry has dates', async () => {
    const { items } = await render(ENTRIES.map((entry) => ({ ...entry, startDate: undefined })));

    expect(items[0].classList.contains('grid')).toBe(false);
    expect(items[0].querySelector('time')).toBeNull();
  });
});
