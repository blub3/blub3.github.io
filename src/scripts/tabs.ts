export function setupTabs(picker: HTMLElement) {
  const tabs = Array.from(picker.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);

  function showPanel(index: number) {
    tabs.forEach((tab, tabIndex) => {
      const selected = index === tabIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[tabIndex].hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', () => showPanel(index));
    tab.addEventListener('keydown', (event) => {
      const navigation: Partial<Record<string, number>> = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = navigation[event.key];
      if (next === undefined) return;
      event.preventDefault();
      showPanel(next);
      tabs[next].focus();
    });
  });
  showPanel(0);
  picker.hidden = false;
}
