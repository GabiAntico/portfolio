import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { animatePageChange } from './page-transition';
import { MovingCovers, ProjectCover } from './project-cover';
import { TransitionName, ViewTransitions } from './view-transitions';

@Component({
  imports: [ProjectCover],
  template: '<i appProjectCover="aula"></i><i appProjectCover="lab"></i>',
})
class HomePage {}

@Component({ template: 'project' })
class ProjectPage {}

describe('animatePageChange', () => {
  const loadPage = vi.fn(() => Promise.resolve());
  let running: Promise<void> | undefined;
  let animatedByBrowser: boolean;
  let onCapture: () => void;
  /** The URL before and after each transition's update. */
  let changes: [TransitionName, string, string][];

  beforeEach(() => {
    loadPage.mockReset().mockResolvedValue(undefined);
    running = undefined;
    animatedByBrowser = false;
    changes = [];
    onCapture = () => undefined;
    const transitions = {
      get running() {
        return running;
      },
      get animatedByBrowser() {
        return animatedByBrowser;
      },
      run: async (name: TransitionName, update: () => Promise<void>) => {
        const router = TestBed.inject(Router);
        const before = router.url;
        onCapture();
        await update();
        changes.push([name, before, router.url]);
      },
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: HomePage, canActivate: [animatePageChange(loadPage)] },
          {
            path: 'projects/:slug',
            component: ProjectPage,
            canActivate: [animatePageChange(loadPage)],
          },
        ]),
        { provide: ViewTransitions, useValue: transitions },
      ],
    });
  });

  it('does not animate the first page', async () => {
    await RouterTestingHarness.create('/');

    expect(changes).toEqual([]);
  });

  it('changes the page inside the transition, once its code has loaded', async () => {
    const harness = await RouterTestingHarness.create('/');

    await harness.navigateByUrl('/projects/aula');

    expect(loadPage).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(changes).toEqual([['page', '/', '/projects/aula']]));
  });

  it('names only the cover of the project it opens, and only meanwhile', async () => {
    const harness = await RouterTestingHarness.create('/');
    const covers = [...harness.routeNativeElement!.querySelectorAll('i')];
    const names = () => covers.map((cover) => cover.style.getPropertyValue('view-transition-name'));
    let captured: string[] = [];
    onCapture = () => (captured = names());
    expect(names()).toEqual(['', '']);

    await harness.navigateByUrl('/projects/aula');

    expect(captured).toEqual(['cover-aula', '']);
    await vi.waitFor(() => expect(TestBed.inject(MovingCovers).slugs()).toEqual([]));
  });

  it('does not animate links to a section of the same page', async () => {
    const harness = await RouterTestingHarness.create('/');

    await harness.navigateByUrl('/#projects');

    expect(TestBed.inject(Router).url).toBe('/#projects');
    expect(changes).toEqual([]);
  });

  it('leaves the page to a transition that is already running', async () => {
    const harness = await RouterTestingHarness.create('/');
    running = Promise.resolve();

    await harness.navigateByUrl('/projects/aula');

    expect(TestBed.inject(Router).url).toBe('/projects/aula');
    expect(changes).toEqual([]);
  });

  it('still changes the page when its code cannot be loaded ahead', async () => {
    const harness = await RouterTestingHarness.create('/');
    loadPage.mockRejectedValue(new Error('offline'));

    await harness.navigateByUrl('/projects/aula');

    expect(TestBed.inject(Router).url).toBe('/projects/aula');
    expect(changes).toEqual([]);
  });
});
