import { buildMetaTags } from './meta-tags';

describe('buildMetaTags', () => {
  const site = { url: 'https://example.dev', name: 'Example' };
  const page = { title: 'Projects — Example', description: 'All my projects.' };
  const contentOf = (tags: ReturnType<typeof buildMetaTags>, key: string) =>
    tags.meta.filter((tag) => tag.name === key || tag.property === key).map((tag) => tag.content);

  it('uses the page title and description', () => {
    const tags = buildMetaTags(page, { site, url: '/en/projects', locale: 'en' });

    expect(tags.title).toBe('Projects — Example');
    expect(contentOf(tags, 'description')).toEqual(['All my projects.']);
    expect(contentOf(tags, 'og:title')).toEqual(['Projects — Example']);
    expect(contentOf(tags, 'og:description')).toEqual(['All my projects.']);
    expect(contentOf(tags, 'og:site_name')).toEqual(['Example']);
  });

  it('builds the canonical URL with a trailing slash, without query or fragment', () => {
    const tags = buildMetaTags(page, { site, url: '/es/projects?tag=java#list', locale: 'es' });

    expect(tags.canonicalUrl).toBe('https://example.dev/es/projects/');
    expect(contentOf(tags, 'og:url')).toEqual(['https://example.dev/es/projects/']);
  });

  it('links every locale and the language selector as x-default', () => {
    const tags = buildMetaTags(page, { site, url: '/en/projects', locale: 'en' });

    expect(tags.alternates).toEqual([
      { hreflang: 'en', href: 'https://example.dev/en/projects/' },
      { hreflang: 'es', href: 'https://example.dev/es/projects/' },
      { hreflang: 'x-default', href: 'https://example.dev/' },
    ]);
  });

  it('handles the locale root', () => {
    const tags = buildMetaTags(page, { site, url: '/es', locale: 'es' });

    expect(tags.canonicalUrl).toBe('https://example.dev/es/');
  });

  it('sets the Open Graph locale and its alternates', () => {
    const tags = buildMetaTags(page, { site, url: '/es', locale: 'es' });

    expect(contentOf(tags, 'og:locale')).toEqual(['es_AR']);
    expect(contentOf(tags, 'og:locale:alternate')).toEqual(['en_US']);
  });

  it('marks noindex pages and gives them no canonical or alternate links', () => {
    const tags = buildMetaTags({ ...page, noindex: true }, { site, url: '/en/404', locale: 'en' });

    expect(contentOf(tags, 'robots')).toEqual(['noindex']);
    expect(tags.canonicalUrl).toBeUndefined();
    expect(tags.alternates).toEqual([]);
    expect(contentOf(tags, 'og:url')).toEqual([]);
  });

  it('does not add a robots tag to indexed pages', () => {
    const tags = buildMetaTags(page, { site, url: '/en', locale: 'en' });

    expect(contentOf(tags, 'robots')).toEqual([]);
  });
});
