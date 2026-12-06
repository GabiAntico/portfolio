import { TestBed } from '@angular/core/testing';
import { ActiveSection } from './active-section';

class FakeIntersectionObserver {
  static instance: FakeIntersectionObserver;
  readonly observed: Element[] = [];

  constructor(readonly callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
    FakeIntersectionObserver.instance = this;
  }

  observe(element: Element): void {
    this.observed.push(element);
  }

  unobserve(): void {
    // Nothing to undo: the tests only check what the service does with the callback.
  }

  emit(...entries: [Element, boolean][]): void {
    this.callback(entries.map(([target, isIntersecting]) => ({ target, isIntersecting })));
  }
}

describe('ActiveSection', () => {
  let activeSection: ActiveSection;
  let projects: HTMLElement;
  let stack: HTMLElement;

  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    activeSection = TestBed.inject(ActiveSection);
    document.body.innerHTML = '<section id="projects"></section><section id="stack"></section>';
    [projects, stack] = [...document.querySelectorAll('section')];
    activeSection.observe(projects);
    activeSection.observe(stack);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('starts with no active section', () => {
    expect(activeSection.id()).toBeUndefined();
  });

  it('follows the section crossing the middle of the viewport', () => {
    FakeIntersectionObserver.instance.emit([projects, true]);
    expect(activeSection.id()).toBe('projects');

    FakeIntersectionObserver.instance.emit([projects, false], [stack, true]);
    expect(activeSection.id()).toBe('stack');

    FakeIntersectionObserver.instance.emit([stack, false]);
    expect(activeSection.id()).toBeUndefined();
  });

  it('prefers the first section in the page when two cross it', () => {
    FakeIntersectionObserver.instance.emit([stack, true], [projects, true]);

    expect(activeSection.id()).toBe('projects');
  });

  it('forgets a section when it is removed', () => {
    FakeIntersectionObserver.instance.emit([projects, true]);
    activeSection.unobserve(projects);

    expect(activeSection.id()).toBeUndefined();
  });
});
