import { TestBed } from '@angular/core/testing';
import { ScrollReveal } from './reveal';
import { ViewTransitions } from './view-transitions';

class FakeIntersectionObserver {
  static instance?: FakeIntersectionObserver;
  readonly observed = new Set<Element>();

  constructor(readonly callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
    FakeIntersectionObserver.instance = this;
  }

  observe(element: Element): void {
    this.observed.add(element);
  }

  unobserve(element: Element): void {
    this.observed.delete(element);
  }

  emit(isIntersecting: boolean, ...targets: Element[]): void {
    this.callback(
      targets.map((target) => ({
        target,
        isIntersecting,
        boundingClientRect: target.getBoundingClientRect(),
      })),
    );
  }
}

describe('ScrollReveal', () => {
  let reducedMotion: boolean;

  beforeEach(() => {
    reducedMotion = false;
    FakeIntersectionObserver.instance = undefined;
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function observe(top: number): HTMLElement {
    const element = document.createElement('div');
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, top, 100, 100));
    TestBed.inject(ScrollReveal).observe(element);
    return element;
  }
  const observer = () => FakeIntersectionObserver.instance!;

  it('hides only what is below the window', () => {
    expect(observe(1200).dataset['reveal']).toBe('hidden');
    expect(observe(300).dataset['reveal']).toBeUndefined();
    expect(observe(-500).dataset['reveal']).toBeUndefined();
  });

  it('hides nothing when the visitor asks for reduced motion', () => {
    reducedMotion = true;

    expect(observe(1200).dataset['reveal']).toBeUndefined();
  });

  it('hides nothing without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);

    expect(observe(1200).dataset['reveal']).toBeUndefined();
  });

  it('waits until a page transition ends', async () => {
    let finish!: () => void;
    let running: Promise<void> | undefined = new Promise((resolve) => (finish = resolve));
    vi.spyOn(TestBed.inject(ViewTransitions), 'running', 'get').mockImplementation(() => running);
    const element = observe(1200);
    document.body.append(element);
    expect(element.dataset['reveal']).toBeUndefined();

    running = undefined;
    finish();
    await vi.waitFor(() => expect(element.dataset['reveal']).toBe('hidden'));
    element.remove();
  });

  it('shows the elements the visitor reaches, from top to bottom and only once', () => {
    const [first, second, far] = [observe(900), observe(1000), observe(3000)];

    observer().emit(false, first, second, far);
    expect(first.dataset['reveal']).toBe('hidden');

    observer().emit(true, second, first);
    expect([first, second, far].map((element) => element.dataset['reveal'])).toEqual([
      'shown',
      'shown',
      'hidden',
    ]);
    expect([first, second].map((element) => element.style.animationDelay)).toEqual(['0ms', '80ms']);
    expect([...observer().observed]).toEqual([far]);
  });

  it('leaves the element as it was once its own animation ends', () => {
    const element = observe(900);
    const child = element.appendChild(document.createElement('span'));
    observer().emit(true, element);

    child.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(element.dataset['reveal']).toBe('shown');

    element.dispatchEvent(new Event('animationend'));
    expect(element.dataset['reveal']).toBeUndefined();
    expect(element.style.animationDelay).toBe('');
  });
});
