import { DOCUMENT } from '@angular/common';
import { ApplicationRef, inject, Injectable } from '@angular/core';
import { prefersReducedMotion } from './reduced-motion';

/** The page changes that animate; `styles.css` styles each one through `data-transition`. */
export type TransitionName = 'theme' | 'language' | 'page';

/**
 * Animates a change of the whole page with the View Transitions API (D-053). Where the API is
 * missing, or the visitor asks for reduced motion, the change just happens.
 */
@Injectable({ providedIn: 'root' })
export class ViewTransitions {
  private readonly document = inject(DOCUMENT);
  private readonly app = inject(ApplicationRef);
  private current?: ViewTransition;
  private lastPopState?: PopStateEvent;

  constructor() {
    this.document.defaultView?.addEventListener('popstate', (event) => {
      this.lastPopState = event;
    });
  }

  /** Resolves when the current transition ends; `undefined` while there is none. */
  get running(): Promise<void> | undefined {
    return this.current?.finished;
  }

  /** Whether the browser animated the last back or forward navigation itself. */
  get animatedByBrowser(): boolean {
    return this.lastPopState?.hasUAVisualTransition ?? false;
  }

  /** Runs `update` and animates from the page before it to the page after it. */
  async run(name: TransitionName, update: () => unknown): Promise<void> {
    if (!this.canAnimate()) {
      await update();
      return;
    }
    const { dataset } = this.document.documentElement;
    dataset['transition'] = name;
    const transition = this.document.startViewTransition(async () => {
      await update();
      // The browser captures the new page when this resolves: wait until Angular has rendered it.
      await this.app.whenStable();
    });
    this.current = transition;
    // Rejects when a newer transition replaces this one. Its update still runs, so nothing is lost.
    transition.ready.catch(() => undefined);
    try {
      await transition.finished;
    } finally {
      if (this.current === transition) {
        this.current = undefined;
        delete dataset['transition'];
      }
    }
  }

  private canAnimate(): boolean {
    return (
      typeof this.document.startViewTransition === 'function' &&
      !prefersReducedMotion(this.document)
    );
  }
}
