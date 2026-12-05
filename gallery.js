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
    lightbox.querySelector('h2').textContent = link.closest('figure').querySelector('strong').textContent;
    lightbox.querySelector('[data-photo-count]').textContent = 'Photo ' + (shown + 1) + ' of ' + links.length;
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
  lightbox.addEventListener('close', () => openingLink?.focus());
}
