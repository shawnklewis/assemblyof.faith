try {
  const preference = localStorage.getItem('faith-assembly-appearance');
  if (preference === 'light' || preference === 'dark') document.documentElement.dataset.appearance = preference;
} catch {}
