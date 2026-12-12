export function setupProjectProgress(story: HTMLElement) {
  const panel = story.querySelector<HTMLElement>('[data-progress-panel]')!;
  const archive = story.querySelector<HTMLDetailsElement>('[data-progress-archive]');
  const chapters = Array.from(story.querySelectorAll<HTMLDetailsElement>('[data-milestone]'));
  const desktop = matchMedia('(min-width: 761px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let displayed: { chapter: HTMLDetailsElement; detail: HTMLElement } | undefined;

  function updatePanel(animate = false) {
    const selected = chapters.find((chapter) => chapter.open && (!archive?.contains(chapter) || archive.open));
    if (displayed && (!desktop.matches || displayed.chapter !== selected)) {
      displayed.chapter.append(displayed.detail);
      displayed = undefined;
    }

    if (desktop.matches && selected && !displayed) {
      const detail = selected.querySelector<HTMLElement>('.milestone-detail')!;
      panel.append(detail);
      displayed = { chapter: selected, detail };
      if (animate && !reduceMotion.matches) {
        detail.animate(
          [{ opacity: 0.75, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 180, easing: 'ease-out' },
        );
      }
    }

    panel.hidden = !displayed;
    story.toggleAttribute('data-progress-split', desktop.matches);
  }

  for (const chapter of chapters) {
    chapter.addEventListener('toggle', () => updatePanel(true));
  }
  archive?.addEventListener('toggle', () => {
    if (!archive.open && desktop.matches && displayed && archive.contains(displayed.chapter)) {
      chapters[0].open = true;
    }
    updatePanel();
  });
  desktop.addEventListener('change', () => updatePanel());
  updatePanel();
}
