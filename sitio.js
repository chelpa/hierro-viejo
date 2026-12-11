const filters = document.querySelector('.filtros');
if (filters) {
  const buttons = Array.from(filters.querySelectorAll('button'));
  const cards = Array.from(document.querySelectorAll('[data-categoria]'));
  const results = document.getElementById('resultados');

  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const card of cards) {
        card.hidden = button.dataset.filtro !== 'Todas' && card.dataset.categoria !== button.dataset.filtro;
      }
      const count = cards.filter(card => !card.hidden).length;
      results.textContent = count === 1 ? '1 receta' : `${count} recetas`;
    });
  }
}

const viewer = document.getElementById('visor');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  for (const link of document.querySelectorAll('.foto a')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      caption.textContent = image.alt;
      viewer.showModal();
    });
  }
}
