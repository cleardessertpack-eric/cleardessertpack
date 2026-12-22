// Links still open the original product photos without JavaScript.
(() => {
  const photo = document.getElementById('tin-photo');
  const caption = document.querySelector('.tin-gallery figcaption');
  const links = document.querySelectorAll('.tin-views a');
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const source = link.querySelector('img');
      photo.src = link.href;
      photo.alt = source.alt;
      photo.width = source.naturalWidth || source.width;
      photo.height = source.naturalHeight || source.height;
      caption.textContent = link.dataset.caption;
      for (const view of links) view.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'true');
    });
  }
})();
