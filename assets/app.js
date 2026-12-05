(function () {
  const input = document.getElementById('article-search');
  const chips = document.querySelectorAll('.filter-chips .chip');
  const cards = document.querySelectorAll('.article-grid .card');
  const countEl = document.getElementById('visible-count');
  if (!cards.length) return;

  let activeFilter = 'all';

  function applyFilter() {
    const q = (input ? input.value : '').trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const cat = card.dataset.category || '';
      const lang = card.dataset.lang || '';
      const hay = (card.dataset.search || '').toLowerCase();
      const matchFilter =
        activeFilter === 'all' ||
        activeFilter === lang ||
        activeFilter === cat;
      const matchQuery = !q || hay.includes(q);
      const show = matchFilter && matchQuery;
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    if (countEl) countEl.textContent = String(visible);
  }

  if (input) {
    input.addEventListener('input', applyFilter);
  }
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter || 'all';
      applyFilter();
    });
  });
})();
