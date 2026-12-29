type Point = { x: number; y: number };

const maximumZoom = 6;
const zoomStep = 1.5;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function setupScreenshotLightbox(dialog: HTMLDialogElement) {
  const links = Array.from(dialog.closest('[data-screenshot-gallery]')!
    .querySelectorAll<HTMLAnchorElement>('[data-screenshot-title]'));
  const stage = dialog.querySelector<HTMLElement>('.screenshot-lightbox-stage')!;
  const image = stage.querySelector('img')!;
  const title = dialog.querySelector('[data-title]')!;
  const count = dialog.querySelector('[data-count]')!;
  const fitHint = dialog.querySelector<HTMLElement>('[data-fit-hint]')!;
  const zoomHint = dialog.querySelector<HTMLElement>('[data-zoom-hint]')!;
  const zoomIn = dialog.querySelector<HTMLButtonElement>('[data-zoom-in]')!;
  const zoomOut = dialog.querySelector<HTMLButtonElement>('[data-zoom-out]')!;
  const fit = dialog.querySelector<HTMLButtonElement>('[data-fit]')!;

  let current = 0;
  let opener: HTMLAnchorElement | undefined;
  let scale = 1;
  let offset = { x: 0, y: 0 };
  let aspectRatio = 1;
  const pointers = new Map<number, Point>();
  let swipeStart: Point | undefined;

  function draw() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const fittedWidth = Math.min(width, height * aspectRatio);
    const fittedHeight = fittedWidth / aspectRatio;
    const limitX = Math.max(0, (fittedWidth * scale - width) / 2);
    const limitY = Math.max(0, (fittedHeight * scale - height) / 2);
    offset.x = clamp(offset.x, -limitX, limitX);
    offset.y = clamp(offset.y, -limitY, limitY);
    image.style.transform = `translate(${offset.x}px, ${offset.y}px) scale(${scale})`;
    stage.toggleAttribute('data-zoomed', scale > 1);
    zoomIn.setAttribute('aria-disabled', String(scale === maximumZoom));
    zoomOut.setAttribute('aria-disabled', String(scale === 1));
    fit.setAttribute('aria-disabled', String(scale === 1));
    fitHint.hidden = scale > 1;
    zoomHint.hidden = scale === 1;
  }

  function resetZoom() {
    scale = 1;
    offset = { x: 0, y: 0 };
    draw();
  }

  function show(index: number) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const thumbnail = link.querySelector('img')!;
    aspectRatio = thumbnail.hasAttribute('width') && thumbnail.hasAttribute('height')
      ? Number(thumbnail.getAttribute('width')) / Number(thumbnail.getAttribute('height'))
      : 16 / 9;
    title.textContent = link.dataset.screenshotTitle!;
    count.textContent = `${current + 1} of ${links.length}`;
    image.alt = thumbnail.alt;
    image.src = link.href;
    swipeStart = undefined;
    resetZoom();
  }

  function zoom(nextScale: number, from = { x: 0, y: 0 }, to = from) {
    const next = clamp(nextScale, 1, maximumZoom);
    const ratio = next / scale;
    offset.x = to.x + (offset.x - from.x) * ratio;
    offset.y = to.y + (offset.y - from.y) * ratio;
    scale = next;
    draw();
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      dialog.showModal();
      show(index);
    });
  });

  dialog.addEventListener('close', () => {
    pointers.clear();
    swipeStart = undefined;
    opener?.focus({ preventScroll: true });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-direction]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset.direction)));
  }

  zoomIn.addEventListener('click', () => zoom(scale * zoomStep));
  zoomOut.addEventListener('click', () => zoom(scale / zoomStep));
  fit.addEventListener('click', resetZoom);

  dialog.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const horizontal = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    const vertical = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
    if (event.target === stage && scale > 1 && (horizontal || vertical)) {
      event.preventDefault();
      offset.x -= horizontal * 60;
      offset.y -= vertical * 60;
      draw();
    } else if (horizontal) {
      event.preventDefault();
      show(current + horizontal);
    }
  });

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size >= 2) return;
    const point = { x: event.clientX, y: event.clientY };
    swipeStart = pointers.size === 0 && scale === 1 ? point : undefined;
    pointers.set(event.pointerId, point);
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener('pointermove', (event) => {
    const before = pointers.get(event.pointerId);
    if (!before) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, point);

    if (pointers.size === 2) {
      const other = Array.from(pointers.entries()).find(([id]) => id !== event.pointerId)![1];
      const distance = Math.hypot(before.x - other.x, before.y - other.y);
      if (distance === 0) return;

      const bounds = stage.getBoundingClientRect();
      const center = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
      const from = { x: (before.x + other.x) / 2 - center.x, y: (before.y + other.y) / 2 - center.y };
      const to = { x: (point.x + other.x) / 2 - center.x, y: (point.y + other.y) / 2 - center.y };
      zoom(scale * Math.hypot(point.x - other.x, point.y - other.y) / distance, from, to);
    } else if (scale > 1) {
      offset.x += point.x - before.x;
      offset.y += point.y - before.y;
      draw();
    }
  });

  stage.addEventListener('pointerup', (event) => {
    if (!pointers.delete(event.pointerId)) return;
    if (!swipeStart) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      show(current + (dx < 0 ? 1 : -1));
    }
  });

  function cancelPointer(event: PointerEvent) {
    if (pointers.delete(event.pointerId)) swipeStart = undefined;
  }

  stage.addEventListener('pointercancel', cancelPointer);
  stage.addEventListener('lostpointercapture', cancelPointer);
  window.addEventListener('resize', () => {
    if (dialog.open) draw();
  });
}
