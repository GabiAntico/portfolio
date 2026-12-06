import { renderMarkdown } from './render-markdown';

describe('renderMarkdown', () => {
  it('renders paragraphs, headings, emphasis and links', () => {
    const html = renderMarkdown(
      '## Problem\n\nTeachers lacked **feedback**.\n\nSee [the site](https://example.com).',
    );

    expect(html).toContain('<h2>Problem</h2>');
    expect(html).toContain('<strong>feedback</strong>');
    expect(html).toContain('<a href="https://example.com">the site</a>');
  });

  it('renders GitHub-flavored lists and inline code', () => {
    const html = renderMarkdown('- Built the `QuestService`\n- Wrote tests');

    expect(html).toContain('<li>Built the <code>QuestService</code></li>');
    expect(html).toContain('<li>Wrote tests</li>');
  });

  it('returns an empty string for empty content', () => {
    expect(renderMarkdown('')).toBe('');
  });
});
