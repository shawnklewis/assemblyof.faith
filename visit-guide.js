const button = document.querySelector('[data-copy-guide]');
if (button && navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const feedback = document.querySelector('[data-guide-feedback]');
    const address = document.querySelector('address').innerText.trim().replace(/\s*\n\s*/g, ', ');
    try {
      await navigator.clipboard.writeText(address);
      feedback.textContent = 'Address copied.';
    } catch {
      feedback.textContent = 'Select the address above to copy it.';
    }
  });
}
