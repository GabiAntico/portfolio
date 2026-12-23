/** Whether the visitor's system asks for less motion. */
export function prefersReducedMotion(document: Document): boolean {
  return Boolean(document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
