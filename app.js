(() => {
  const tickets = [...document.querySelectorAll('.ticket')];
  const links = [...document.querySelectorAll('.sidebar nav a')];
  const search = document.querySelector('#search');
  const status = document.querySelector('#status');
  const progress = document.querySelector('#progress');
  const boxes = [...document.querySelectorAll('[data-done]')];
  const key = 'quantum-physics-done-v1';
  let done = [];
  try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) done = saved; } catch {}
  const update = () => { progress.textContent = `Изучено ${boxes.filter(box => box.checked).length} из ${boxes.length}`; };
  boxes.forEach(box => {
    box.checked = done.includes(box.dataset.done);
    box.addEventListener('change', () => {
      done = boxes.filter(item => item.checked).map(item => item.dataset.done);
      try { localStorage.setItem(key, JSON.stringify(done)); } catch {}
      update();
    });
  });
  update();
  document.querySelector('#reset').addEventListener('click', () => {
    boxes.forEach(box => { box.checked = false; }); done = [];
    try { localStorage.removeItem(key); } catch {}
    update();
  });
  search.addEventListener('input', () => {
    const q = search.value.trim().toLocaleLowerCase('ru'); let count = 0;
    tickets.forEach((ticket, i) => {
      const hit = !q || ticket.dataset.search.includes(q) || String(i + 1) === q;
      ticket.hidden = !hit; links[i].hidden = !hit; if (hit) count++;
    });
    status.textContent = q ? `Найдено билетов: ${count}` : '';
  });
  links.forEach(link => link.addEventListener('click', () => {
    links.forEach(item => item.classList.remove('current'));
    link.classList.add('current');
  }));
})();
