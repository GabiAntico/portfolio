import { isNavItemActive, NavItem } from './nav-items';

describe('isNavItemActive', () => {
  const home: NavItem = { path: '', labelKey: 'home' };
  const projects: NavItem = { path: '', fragment: 'projects', activeOn: 'projects', labelKey: 'p' };
  const about: NavItem = { path: 'about', labelKey: 'about' };

  it('marks the landing page entry at its top only', () => {
    expect(isNavItemActive(home, '')).toBe(true);
    expect(isNavItemActive(home, '', 'projects')).toBe(false);
    expect(isNavItemActive(home, 'about')).toBe(false);
  });

  it('marks a section entry while its section is in view', () => {
    expect(isNavItemActive(projects, '', 'projects')).toBe(true);
    expect(isNavItemActive(projects, '', 'stack')).toBe(false);
    expect(isNavItemActive(projects, '')).toBe(false);
  });

  it('marks an entry on the pages under its `activeOn` path', () => {
    expect(isNavItemActive(projects, 'projects/aula')).toBe(true);
    expect(isNavItemActive(projects, 'about')).toBe(false);
  });

  it('marks a page entry on the page and the pages under it', () => {
    expect(isNavItemActive(about, 'about')).toBe(true);
    expect(isNavItemActive(about, 'about/more')).toBe(true);
    expect(isNavItemActive(about, 'aboutx')).toBe(false);
  });
});
