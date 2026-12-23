import { Project } from './project';

/**
 * Read access to the published projects (D-003). Components depend on this contract, never on
 * the data source: phase 1 reads a bundled JSON file, phase 3 will read the API.
 */
export abstract class ProjectsRepository {
  /** Published projects, sorted by `order`. */
  abstract list(): Promise<readonly Project[]>;

  /** The published project with this slug, or `undefined` if there is none. */
  abstract findBySlug(slug: string): Promise<Project | undefined>;
}
