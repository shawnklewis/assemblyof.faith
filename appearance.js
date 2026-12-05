try {
  const preference = localStorage.getItem('faith-assembly-appearance');
  if (preference === 'light' || preference === 'dark') document.documentElement.dataset.appearance = preference;
} catch {}

// The control itself, on whichever pages carry one
function wireAppearance() {
  const control = document.querySelector('[data-appearance-select]');
  if (!control) return;
  control.value = document.documentElement.dataset.appearance || 'system';
  control.parentElement.hidden = false;
  control.addEventListener('change', () => {
    const appearance = control.value;
    if (appearance === 'system') delete document.documentElement.dataset.appearance;
    else document.documentElement.dataset.appearance = appearance;
    try { localStorage.setItem('faith-assembly-appearance', appearance); } catch {}
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireAppearance);
else wireAppearance();
