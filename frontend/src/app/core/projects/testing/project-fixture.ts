import { Project } from '../project';

/** A valid published project for specs; override only the fields a test cares about. */
export function projectFixture(overrides: Partial<Project> = {}): Project {
  const slug = overrides.slug ?? 'sample-project';
  return {
    id: slug,
    slug,
    title: { en: `Title of ${slug}`, es: `Título de ${slug}` },
    summary: { en: 'Summary', es: 'Resumen' },
    category: { en: 'Web app', es: 'Aplicación web' },
    stage: 'in-use',
    role: { en: 'Role', es: 'Rol' },
    sections: {
      context: { en: 'Context', es: 'Contexto' },
      solution: { en: 'Solution', es: 'Solución' },
      contribution: { en: 'Contribution', es: 'Aporte' },
      challenges: { en: 'Challenges', es: 'Desafíos' },
      results: { en: 'Results', es: 'Resultados' },
    },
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
