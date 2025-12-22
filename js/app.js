const leftPanel = document.querySelector('[data-panel="left"]');
const bottomPanel = document.querySelector('[data-panel="bottom"]');
const palette = document.querySelector('[data-panel="palette"]');
const paletteInput = palette ? palette.querySelector('input') : null;

const toggleLeft = () => {
  if (!leftPanel) return;
  leftPanel.classList.toggle('is-collapsed');
};

const toggleBottom = () => {
  if (!bottomPanel) return;
  bottomPanel.classList.toggle('is-collapsed');
};

const showPalette = () => {
  if (!palette) return;
  palette.classList.remove('is-hidden');
  palette.setAttribute('aria-hidden', 'false');
  if (paletteInput) {
    paletteInput.value = '';
    paletteInput.focus();
  }
};

const hidePalette = () => {
  if (!palette) return;
  palette.classList.add('is-hidden');
  palette.setAttribute('aria-hidden', 'true');
};

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (target.matches('[data-action="toggle-left"]')) {
    toggleLeft();
  }

  if (target.matches('[data-action="toggle-bottom"]')) {
    toggleBottom();
  }

  if (target.matches('[data-action="toggle-palette"]')) {
    showPalette();
  }

  if (target.classList.contains('command-palette')) {
    hidePalette();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    hidePalette();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
    event.preventDefault();
    showPalette();
  }
});
