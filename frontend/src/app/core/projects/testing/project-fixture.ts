import { Project } from '../project';

/** A valid published project for specs; override only the fields a test cares about. */
export function projectFixture(overrides: Partial<Project> = {}): Project {
  const slug = overrides.slug ?? 'sample-project';
  return {
    id: slug,
    slug,
    title: { en: `Title of ${slug}`, es: `Título de ${slug}` },
    summary: { en: 'Summary', es: 'Resumen' },
    description: { en: 'Description', es: 'Descripción' },
    role: { en: 'Role', es: 'Rol' },
    stack: ['Angular'],
    coverImage: {
      src: `/projects/${slug}/cover.webp`,
      alt: { en: 'Cover', es: 'Portada' },
      width: 1200,
      height: 750,
    },
    gallery: [],
    links: [],
    startDate: '2024-03-01',
    featured: false,
    order: 1,
    status: 'published',
    ...overrides,
  };
}
