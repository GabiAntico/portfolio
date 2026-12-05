import { inject, Injectable, InjectionToken } from '@angular/core';
import { Project } from './project';
import { ProjectsRepository } from './projects-repository';

/**
 * Loads every project, drafts included. Bundled with a dynamic import instead of fetched over
 * HTTP, so it works the same in the browser and while prerendering.
 */
export const PROJECTS_SOURCE = new InjectionToken<() => Promise<readonly Project[]>>(
  'PROJECTS_SOURCE',
  {
    providedIn: 'root',
    // JSON imports are typed loosely (e.g. `status: string`); `projects-data.spec.ts`
    // validates the file against the model.
    factory: () => async () =>
      (await import('../../../data/projects.json')).default as readonly Project[],
  },
);

@Injectable()
export class StaticProjectsRepository extends ProjectsRepository {
  private readonly loadSource = inject(PROJECTS_SOURCE);
  private published?: Promise<readonly Project[]>;

  list(): Promise<readonly Project[]> {
    this.published ??= this.loadSource()
      .then((projects) =>
        projects
          .filter((project) => project.status === 'published')
          .sort((a, b) => a.order - b.order),
      )
      .catch((error: unknown) => {
        // Do not cache a failure (e.g. a chunk that failed to load): the next call retries.
        this.published = undefined;
        throw error;
      });
    return this.published;
  }

  async findBySlug(slug: string): Promise<Project | undefined> {
    return (await this.list()).find((project) => project.slug === slug);
  }
}
