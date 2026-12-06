// The locations, as tabs: one behaviour for the homepage's contact band and
// for the Spanish visit page. Without scripting every panel is simply on the
// page, which is why the hiding lives in CSS behind .js and this file is what
// puts that class there — if it never loads, the reader still gets all three.
(() => {
  const group = document.querySelector('[data-location-tabs]');
  if (!group) return;

  const tabs = [...group.querySelectorAll('[role="tab"]')];
  const panelFor = tab => document.getElementById(tab.getAttribute('aria-controls'));
  if (tabs.length < 2 || tabs.some(tab => !panelFor(tab))) return;

  document.documentElement.classList.add('js');
  let chosen = Math.max(0, tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));

  // The panels share one cell so nothing below them jumps about, and the cell
  // follows whichever is showing, so a short location leaves no hole under it.
  const panels = group.querySelector('.loc-panels');
  const fit = () => {
    if (!panels) return;
    // Room for a focus ring at the foot of the panel, and never a measurement
    // of our own doing: the panels sit at the start of the cell, not stretched.
    const wanted = Math.round(panelFor(tabs[chosen]).getBoundingClientRect().height) + 8;
    if (Math.abs(wanted - parseFloat(panels.style.height || 0)) > 1) {
      panels.style.height = wanted + 'px';
    }
  };

  const select = (next, { focus = true } = {}) => {
    if (next === chosen || !tabs[next]) return;
    const from = next > chosen ? '1.25rem' : '-1.25rem';
    tabs.forEach((tab, index) => {
      const panel = panelFor(tab);
      const on = index === next;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      panel.removeAttribute('data-enter');
      if (on) {
        panel.removeAttribute('aria-hidden');
        panel.style.setProperty('--from', from);
        void panel.offsetWidth;            // let the animation restart
        panel.setAttribute('data-enter', '');
      } else {
        panel.setAttribute('aria-hidden', 'true');
      }
    });
    chosen = next;
    fit();
    if (focus) tabs[next].focus();
    // Whatever else on the page follows the chosen location, such as the
    // homepage's enquiry form, hears about it here.
    group.dispatchEvent(new CustomEvent('locationchange', {
      detail: { location: tabs[next].dataset.location, key: tabs[next].dataset.locationKey },
    }));
  };

  // How the rest of a page opens a location by name
  group.selectLocation = (name, options) => {
    const index = tabs.findIndex(tab =>
      tab.dataset.location === name || tab.dataset.locationKey === name);
    if (index >= 0) select(index, { focus: false, ...options });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index, { focus: false }));
    tab.addEventListener('keydown', event => {
      const step = { ArrowRight: 1, ArrowLeft: -1, Home: -Infinity, End: Infinity }[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const next = step === -Infinity ? 0
        : step === Infinity ? tabs.length - 1
        : (index + step + tabs.length) % tabs.length;
      select(next);
    });
  });

  // Arriving with ?location=brazil
  const asked = new URLSearchParams(window.location.search).get('location');
  if (asked) group.selectLocation(asked.toLowerCase());

  // Arriving at a panel's own anchor, as the English guide pages link here.
  // A hidden panel would otherwise be scrolled to and never read.
  const fromHash = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const index = tabs.findIndex(tab => tab.getAttribute('aria-controls') === id);
    if (index >= 0) select(index, { focus: false });
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);

  // Landing on a panel should show the tabs above it too, otherwise the reader
  // never learns the other locations are a keypress away. Measured, because
  // the strip is one row on a desktop and three on a phone.
  const reserveTabs = () => {
    const gap = Math.round(panelFor(tabs[chosen]).getBoundingClientRect().top
      - group.getBoundingClientRect().top) + 12;
    for (const tab of tabs) panelFor(tab).style.scrollMarginTop = gap + 'px';
  };
  reserveTabs();
  window.addEventListener('resize', reserveTabs);

  // Late web fonts, a longer line on a narrow phone, the next-service line
  // appearing: the cell is remeasured rather than guessed once.
  fit();
  if (panels && 'ResizeObserver' in window) {
    const watch = new ResizeObserver(fit);
    for (const tab of tabs) watch.observe(panelFor(tab));
  }
})();
