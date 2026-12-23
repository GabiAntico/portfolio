import { TestBed } from '@angular/core/testing';
import { ViewTransitions } from './view-transitions';

describe('ViewTransitions', () => {
  const root = document.documentElement;
  let reducedMotion: boolean;

  beforeEach(() => {
    reducedMotion = false;
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(document, 'startViewTransition');
    delete root.dataset['transition'];
  });

  /** Fakes the browser API: runs the update, then waits for `finish()`. */
  function stubApi() {
    const finishers: (() => void)[] = [];
    const startViewTransition = vi.fn((update: () => Promise<void>) => {
      const finished = new Promise<void>((resolve) => finishers.push(resolve));
      return {
        ready: Promise.reject(new Error('skipped')),
        finished: update().then(() => finished),
      };
    });
    Object.assign(document, { startViewTransition });
    return { startViewTransition, finish: (index: number) => finishers[index]() };
  }

  const run = (update: () => unknown) => TestBed.inject(ViewTransitions).run('theme', update);

  it('just runs the update when the browser has no view transitions', async () => {
    const update = vi.fn();

    await run(update);

    expect(update).toHaveBeenCalledOnce();
    expect(root.dataset['transition']).toBeUndefined();
  });

  it('just runs the update when the visitor asks for reduced motion', async () => {
    const { startViewTransition } = stubApi();
    reducedMotion = true;
    const update = vi.fn();

    await run(update);

    expect(update).toHaveBeenCalledOnce();
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it('names the transition on the root element while it runs', async () => {
    const { finish } = stubApi();
    const update = vi.fn();

    const done = run(update);
    expect(update).toHaveBeenCalledOnce();
    expect(root.dataset['transition']).toBe('theme');

    finish(0);
    await done;
    expect(root.dataset['transition']).toBeUndefined();
  });

  it('tells whether a transition is running', async () => {
    const { finish } = stubApi();
    const transitions = TestBed.inject(ViewTransitions);
    expect(transitions.running).toBeUndefined();

    const done = run(vi.fn());
    expect(transitions.running).toBeInstanceOf(Promise);

    finish(0);
    await done;
    expect(transitions.running).toBeUndefined();
  });

  it('tells whether the browser animated the last back or forward navigation', () => {
    const transitions = TestBed.inject(ViewTransitions);
    // Not every test environment knows this option of the event, so it is defined on it.
    const goBack = (hasUAVisualTransition: boolean) =>
      window.dispatchEvent(
        Object.defineProperty(new PopStateEvent('popstate'), 'hasUAVisualTransition', {
          value: hasUAVisualTransition,
        }),
      );
    expect(transitions.animatedByBrowser).toBe(false);

    goBack(true);
    expect(transitions.animatedByBrowser).toBe(true);

    goBack(false);
    expect(transitions.animatedByBrowser).toBe(false);
  });

  it('keeps the name when a newer transition replaces an older one', async () => {
    const { finish } = stubApi();
    const first = run(vi.fn());
    const second = run(vi.fn());

    finish(0);
    await first;
    expect(root.dataset['transition']).toBe('theme');

    finish(1);
    await second;
    expect(root.dataset['transition']).toBeUndefined();
  });
});
