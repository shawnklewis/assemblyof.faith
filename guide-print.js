const guidePrint = document.querySelector('[data-print-guide]');
if (guidePrint) {
  guidePrint.hidden = false;
  guidePrint.addEventListener('click', () => window.print());
}
