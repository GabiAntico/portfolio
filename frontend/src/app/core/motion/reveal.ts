import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  Injectable,
} from '@angular/core';
import { prefersReducedMotion } from './reduced-motion';
import { ViewTransitions } from './view-transitions';

/** Delay between elements that appear together, and how many of them wait. */
const STAGGER_MS = 80;
const MAX_STAGGERED = 5;

/**
 * Makes elements appear as the visitor scrolls to them, once each (D-054). It only hides what is
 * still below the window, so nothing on screen flickers and everything stays visible in the
 * prerendered page, without JavaScript, without `IntersectionObserver` or with reduced motion.
 * `styles.css` holds the styles of `data-reveal`.
 */
@Injectable({ providedIn: 'root' })
export class ScrollReveal {
  private readonly document = inject(DOCUMENT);
  private readonly transitions = inject(ViewTransitions);
  private observer?: IntersectionObserver;

  /** Browser only: call it after rendering. */
  observe(element: HTMLElement): void {
    const { running } = this.transitions;
    if (running) {
      // The new page is still finding its scroll position, and a transition must show it complete.
      const retry = () => {
        if (element.isConnected) {
          this.observe(element);
        }
      };
      running.then(retry, retry);
      return;
    }
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion(this.document)) {
      return;
    }
    if (element.getBoundingClientRect().top < this.document.documentElement.clientHeight) {
      return;
    }
    element.dataset['reveal'] = 'hidden';
    // The margin waits until the element is clearly inside the window.
    this.observer ??= new IntersectionObserver((entries) => this.show(entries), {
      rootMargin: '0px 0px -8% 0px',
    });
    this.observer.observe(element);
  }

  unobserve(element: HTMLElement): void {
    this.observer?.unobserve(element);
  }

  private show(entries: readonly IntersectionObserverEntry[]): void {
    entries
      .filter((entry) => entry.isIntersecting)
      // In reading order: entries come in the order Angular created the elements.
      .sort(
        ({ boundingClientRect: a }, { boundingClientRect: b }) => a.top - b.top || a.left - b.left,
      )
      .map((entry) => entry.target as HTMLElement)
      .forEach((element, index) => {
        this.unobserve(element);
        element.style.animationDelay = `${Math.min(index, MAX_STAGGERED) * STAGGER_MS}ms`;
        element.dataset['reveal'] = 'shown';
        element.addEventListener('animationend', (event) => this.finish(element, event));
      });
  }

  /** Leaves the element as it was, so nothing replays the animation later. */
  private finish(element: HTMLElement, event: Event): void {
    // The animations of its children bubble up to it.
    if (event.target === element) {
      delete element.dataset['reveal'];
      element.style.removeProperty('animation-delay');
    }
  }
}

/** Makes its element appear when the visitor scrolls to it. Never use it in the first screen. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const scrollReveal = inject(ScrollReveal);
    afterNextRender(() => scrollReveal.observe(element));
    inject(DestroyRef).onDestroy(() => scrollReveal.unobserve(element));
  }
}
