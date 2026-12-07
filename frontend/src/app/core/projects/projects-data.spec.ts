import { TestBed } from '@angular/core/testing';
import { LOCALES } from '../i18n/locales';
import { LocalizedText } from '../i18n/localized-text';
import { renderMarkdown } from '../markdown/render-markdown';
import { CASE_STUDY_SECTIONS, Project, ProjectImage } from './project';
import { PROJECTS_SOURCE } from './static-projects-repository';

/**
 * Validates `src/data/projects.json` against the `Project` model. JSON imports are only loosely
 * typed, so this spec is what keeps the data honest (D-011).
 */
describe('projects.json', () => {
  let projects: readonly Project[];

  beforeAll(async () => {
    projects = await TestBed.inject(PROJECTS_SOURCE)();
  });

  const isLocalized = (text: LocalizedText | undefined) =>
    LOCALES.every((locale) => typeof text?.[locale] === 'string' && text[locale].trim() !== '');
  const isIsoDate = (value: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
  const isValidImage = (image: ProjectImage) =>
    image.src.startsWith('/') &&
    isLocalized(image.alt) &&
    Number.isInteger(image.width) &&
    Number.isInteger(image.height) &&
    image.width > 0 &&
    image.height > 0;

  it('has unique ids and slugs', () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it('uses kebab-case slugs', () => {
    for (const project of projects) {
      expect(project.slug, project.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('fills every text in every locale', () => {
    for (const project of projects) {
      for (const field of ['title', 'summary', 'category', 'role'] as const) {
        expect(isLocalized(project[field]), `${project.slug}.${field}`).toBe(true);
      }
      if (project.team) {
        expect(isLocalized(project.team), `${project.slug}.team`).toBe(true);
      }
      for (const link of project.links) {
        if (link.label) {
          expect(isLocalized(link.label), `${project.slug} link label`).toBe(true);
        }
      }
    }
  });

  it('writes every case-study section but architecture, with headings from level 3', () => {
    for (const project of projects) {
      for (const id of CASE_STUDY_SECTIONS) {
        const body = project.sections[id];
        if (id === 'architecture' && body === undefined) {
          continue;
        }
        expect(isLocalized(body), `${project.slug}.sections.${id}`).toBe(true);
        for (const locale of LOCALES) {
          const html = renderMarkdown(body![locale]);
          expect(html, `${project.slug}.sections.${id}.${locale}`).not.toMatch(/<h[12]/);
        }
      }
    }
  });

  it('has a valid status, stack and order', () => {
    for (const project of projects) {
      expect(['draft', 'published'], project.slug).toContain(project.status);
      expect(['in-use', 'academic', 'prototype', 'in-development'], project.slug).toContain(
        project.stage,
      );
      expect(project.stack.length, project.slug).toBeGreaterThan(0);
      expect(Number.isInteger(project.order), project.slug).toBe(true);
      expect(typeof project.featured, project.slug).toBe('boolean');
    }
  });

  it('uses ISO dates, with the end after the start', () => {
    for (const project of projects) {
      expect(isIsoDate(project.startDate), project.slug).toBe(true);
      if (project.endDate !== undefined) {
        expect(isIsoDate(project.endDate), project.slug).toBe(true);
        expect(project.endDate >= project.startDate, project.slug).toBe(true);
      }
    }
  });

  it('describes every image with a path, alt text and size', () => {
    for (const project of projects) {
      for (const image of [project.coverImage, ...project.gallery]) {
        expect(isValidImage(image), `${project.slug}: ${image.src}`).toBe(true);
      }
    }
  });

  it('uses 16:10 cover images, so project cards line up', () => {
    for (const { slug, coverImage } of projects) {
      expect(coverImage.width * 10, `${slug}: ${coverImage.src}`).toBe(coverImage.height * 16);
    }
  });

  it('only links over https', () => {
    for (const project of projects) {
      for (const link of project.links) {
        expect(['repository', 'website'], project.slug).toContain(link.type);
        expect(link.url, project.slug).toMatch(/^https:\/\//);
      }
    }
  });
});
