import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Project } from '../../core/projects/project';
import { ProjectsRepository } from '../../core/projects/projects-repository';

/**
 * Loads the published projects before the page renders, so they are in the prerendered HTML.
 */
export const projectsResolver: ResolveFn<readonly Project[]> = () =>
  inject(ProjectsRepository).list();
