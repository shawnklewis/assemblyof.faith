try {
  const preference = localStorage.getItem('faith-assembly-appearance');
  if (preference === 'light' || preference === 'dark') document.documentElement.dataset.appearance = preference;
} catch {}

// The control itself, on whichever pages carry one
function wireAppearance() {
  const choices = [...document.querySelectorAll('[data-appearance-choice]')];
  if (!choices.length) return;
  const chosen = document.documentElement.dataset.appearance || 'system';
  for (const choice of choices) {
    choice.checked = choice.value === chosen;
    choice.addEventListener('change', () => {
      if (!choice.checked) return;
      const appearance = choice.value;
      if (appearance === 'system') delete document.documentElement.dataset.appearance;
      else document.documentElement.dataset.appearance = appearance;
      try { localStorage.setItem('faith-assembly-appearance', appearance); } catch {}
    });
  }
  choices[0].closest('.appearance-control').hidden = false;
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireAppearance);
else wireAppearance();
