const lightbox = document.getElementById('gallery-lightbox');
if (typeof lightbox?.showModal === 'function') {
  let openingLink;
  for (const link of document.querySelectorAll('[data-gallery-photo]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const image = link.querySelector('img');
      const full = lightbox.querySelector('img');
      full.src = link.href;
      full.alt = image.alt;
      full.width = Number(image.getAttribute('width'));
      full.height = Number(image.getAttribute('height'));
      lightbox.querySelector('h2').textContent = link.closest('figure').querySelector('strong').textContent;
      openingLink = link;
      lightbox.showModal();
    });
  }
  lightbox.addEventListener('close', () => openingLink?.focus());
}
