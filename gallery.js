const lightbox = document.getElementById('gallery-lightbox');
if (typeof lightbox?.showModal === 'function') {
  let openingLink;
  const links = Array.from(document.querySelectorAll('[data-gallery-photo]'));
  let shown = 0;
  function showPhoto(index) {
    shown = (index + links.length) % links.length;
    const link = links[shown];
    const image = link.querySelector('img');
    const full = lightbox.querySelector('img');
    full.src = link.href;
    full.alt = image.alt;
    full.width = Number(image.getAttribute('width'));
    full.height = Number(image.getAttribute('height'));
    const figure = link.closest('figure');
    lightbox.querySelector('h2').textContent = figure.querySelector('strong').textContent;
    const caption = lightbox.querySelector('[data-photo-caption]');
    if (caption) {
      caption.textContent = image.alt || '';
      caption.hidden = !image.alt;
    }
    lightbox.querySelector('[data-photo-count]').textContent = 'Photo ' + (shown + 1) + ' of ' + links.length;
    // Have the neighbours ready before they are asked for
    for (const step of [-1, 1]) {
      const neighbour = links[(shown + step + links.length) % links.length];
      const ahead = new Image();
      ahead.src = neighbour.href;
    }
  }
  lightbox.querySelector('[data-photo-back]').addEventListener('click', () => showPhoto(shown - 1));
  lightbox.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(shown + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(shown + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      showPhoto(links.indexOf(link));
      openingLink = link;
      lightbox.showModal();
    });
  }
  // A click on the backdrop closes the photo
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  // Swipe through the set on a touchscreen
  let swipeFrom = null;
  lightbox.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    swipeFrom = { x: event.clientX, y: event.clientY };
  });
  lightbox.addEventListener('pointerup', event => {
    if (!swipeFrom) return;
    const dx = event.clientX - swipeFrom.x;
    const dy = event.clientY - swipeFrom.y;
    swipeFrom = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) showPhoto(shown + (dx < 0 ? 1 : -1));
  });
  lightbox.addEventListener('pointercancel', () => { swipeFrom = null; });
  lightbox.addEventListener('close', () => openingLink?.focus());
}
