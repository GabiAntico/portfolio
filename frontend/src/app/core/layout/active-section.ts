import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';

/**
 * The landing-page section in the middle of the viewport, for the navbar (D-043). Sections register
 * with `appSpySection`; an `IntersectionObserver` watches a thin band at the viewport's middle,
 * so only one section crosses it at a time. `undefined` while none does (e.g. at the hero) and
 * while prerendering.
 */
@Injectable({ providedIn: 'root' })
export class ActiveSection {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly crossing = new Set<Element>();
  private observer?: IntersectionObserver;
  private readonly current = signal<string | undefined>(undefined);

  /** The `id` of the active section. */
  readonly id = this.current.asReadonly();

  observe(section: Element): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') {
      return;
    }
    this.observer ??= new IntersectionObserver((entries) => this.update(entries), {
      rootMargin: '-45% 0px -54% 0px',
    });
    this.observer.observe(section);
  }

  unobserve(section: Element): void {
    this.observer?.unobserve(section);
    this.crossing.delete(section);
    this.refresh();
  }

  private update(entries: readonly IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        this.crossing.add(entry.target);
      } else {
        this.crossing.delete(entry.target);
      }
    }
    this.refresh();
  }

  private refresh(): void {
    const [first] = [...this.crossing].sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );
    this.current.set(first?.id || undefined);
  }
}

/** Registers a landing-page section (it needs an `id`) with `ActiveSection`. */
@Directive({ selector: 'section[appSpySection]' })
export class SpySection {
  constructor() {
    const section = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const activeSection = inject(ActiveSection);
    afterNextRender(() => activeSection.observe(section));
    inject(DestroyRef).onDestroy(() => activeSection.unobserve(section));
  }
}
