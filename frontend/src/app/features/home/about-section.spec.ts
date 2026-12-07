import { TestBed } from '@angular/core/testing';
import { provideTransloco } from '@jsverse/transloco';
import { AboutSection } from './about-section';

describe('AboutSection', () => {
  it('shows the heading, three paragraphs and four values, with no images', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const fixture = TestBed.createComponent(AboutSection);
    await fixture.whenStable();
    const section = (fixture.nativeElement as HTMLElement).querySelector('section#about')!;

    expect(section.getAttribute('aria-labelledby')).toBe('about-title');
    expect(section.querySelector('h2')!.id).toBe('about-title');
    expect(section.querySelectorAll('.lg\\:col-span-7 > p')).toHaveLength(3);
    expect(
      [...section.querySelectorAll('ul > li h3')].map((title) => title.textContent!.trim()),
    ).toEqual([
      'home.about.values.discipline.title',
      'home.about.values.curiosity.title',
      'home.about.values.responsibility.title',
      'home.about.values.consistency.title',
    ]);
    expect(section.querySelector('img')).toBeNull();
  });
});
