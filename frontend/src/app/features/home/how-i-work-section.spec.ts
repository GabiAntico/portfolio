import { TestBed } from '@angular/core/testing';
import { provideTransloco } from '@jsverse/transloco';
import { HowIWorkSection } from './how-i-work-section';

describe('HowIWorkSection', () => {
  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const fixture = TestBed.createComponent(HowIWorkSection);
    await fixture.whenStable();
    const section = fixture.nativeElement.querySelector('section#how-i-work') as HTMLElement;
    const tabs = () => [...section.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const visiblePanels = () =>
      [...section.querySelectorAll<HTMLElement>('[role="tabpanel"]')]
        .filter((panel) => !panel.hidden)
        .map((panel) => panel.id);
    const press = async (key: string) => {
      section
        .querySelector('[role="tab"][aria-selected="true"]')!
        .dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    return { fixture, section, tabs, visiblePanels, press };
  }

  it('shows the first of five stages by default, as tabs linked to their panels', async () => {
    const { tabs, visiblePanels } = await render();

    expect(tabs().map((tab) => tab.id)).toEqual([
      'stage-tab-detect',
      'stage-tab-design',
      'stage-tab-build',
      'stage-tab-validate',
      'stage-tab-evolve',
    ]);
    expect(tabs().map((tab) => tab.getAttribute('aria-selected'))).toEqual([
      'true',
      'false',
      'false',
      'false',
      'false',
    ]);
    expect(tabs().map((tab) => tab.tabIndex)).toEqual([0, -1, -1, -1, -1]);
    expect(tabs()[0].getAttribute('aria-controls')).toBe('stage-panel-detect');
    expect(visiblePanels()).toEqual(['stage-panel-detect']);
  });

  it('selects a stage on click', async () => {
    const { fixture, tabs, visiblePanels } = await render();

    tabs()[2].click();
    await fixture.whenStable();

    expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
    expect(visiblePanels()).toEqual(['stage-panel-build']);
  });

  it('moves the highlight to the selected stage, whose text comes from that side', async () => {
    const { section, press } = await render();
    const highlight = section.querySelector<HTMLElement>('[data-highlight]')!;
    const text = () => section.querySelector('[role="tabpanel"]:not([hidden]) > div')!;
    const first = highlight.style.transform;
    expect(text().classList).not.toContain('animate-slide-in');

    await press('ArrowRight');
    expect(highlight.style.transform).not.toBe(first);
    expect(text().classList).toContain('animate-slide-in');
    expect(text().getAttribute('style')).toContain('--slide-from: 1.5rem');

    await press('ArrowLeft');
    expect(highlight.style.transform).toBe(first);
    expect(text().getAttribute('style')).toContain('--slide-from: -1.5rem');
  });

  it('moves between stages with the arrow keys, Home and End, wrapping around', async () => {
    const { tabs, visiblePanels, press } = await render();

    await press('ArrowLeft');
    expect(visiblePanels()).toEqual(['stage-panel-evolve']);
    expect(document.activeElement).toBe(tabs()[4]);

    await press('ArrowRight');
    expect(visiblePanels()).toEqual(['stage-panel-detect']);

    await press('End');
    expect(visiblePanels()).toEqual(['stage-panel-evolve']);

    await press('Home');
    expect(visiblePanels()).toEqual(['stage-panel-detect']);
    expect(document.activeElement).toBe(tabs()[0]);
  });

  it('lists every stage for small screens, with the principles and the AI note', async () => {
    const { section } = await render();

    expect(section.querySelectorAll('ol > li')).toHaveLength(5);
    expect(section.querySelectorAll('ul > li h3')).toHaveLength(3);
    expect(section.querySelector('h3:not(ul h3)')!.textContent!.trim()).toBe(
      'home.howIWork.ai.title',
    );
  });
});
