import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { Home } from './home';

describe('Home', () => {
  it('shows the hero and then the projects section', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const fixture = TestBed.createComponent(Home);
    fixture.componentRef.setInput('projects', [projectFixture({ slug: 'aula' })]);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect([...page.children].map((child) => child.tagName.toLowerCase())).toEqual([
      'app-hero',
      'app-projects-section',
      'app-how-i-work-section',
      'app-stack-section',
      'app-background-section',
      'app-about-section',
      'app-contact-section',
    ]);
    expect(page.querySelector('section#projects h3')!.textContent!.trim()).toBe('Title of aula');
  });
});
