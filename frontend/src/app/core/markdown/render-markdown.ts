import { Marked } from 'marked';

/** GitHub-flavored Markdown, rendered synchronously so the output is in the prerendered HTML. */
const markdown = new Marked({ gfm: true, async: false });

/**
 * Renders site content written in Markdown (e.g. project descriptions) to HTML (D-039).
 * Bind the result with `[innerHTML]`: Angular's sanitizer still removes anything unsafe.
 */
export function renderMarkdown(source: string): string {
  return markdown.parse(source, { async: false });
}
