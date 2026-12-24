(() => {
  const root = document.querySelector('#marker'),
    q = (s) => root.querySelector(s);
  let saved = null;
  const total = () => Math.max(1, Math.min(2000, Math.round(Number(q('#total').value) || 1)));
  function data() {
    const pages = total(),
      current = Math.max(0, Math.min(pages, Number(q('#current').value)));
    return {
      title: q('#title').value.trim() || 'Untitled',
      totalPages: pages,
      currentPage: current
    };
  }
  function render(message) {
    const d = data(),
      f = d.currentPage / d.totalPages;
    q('#current').max = d.totalPages;
    q('#current').value = d.currentPage;
    q('#current-out').textContent = d.currentPage + ' / ' + d.totalPages;
    q('#progress-text').textContent = (f * 100).toFixed(1) + '% READ';
    q('#ribbon').style.left = f * 100 + '%';
    q('#read-block').style.width = f * 100 + '%';
    q('#progress').value = f;
    q('#remaining').textContent = d.totalPages - d.currentPage + ' pages remaining';
    q('#page-label').textContent = 'Page ' + d.currentPage + ' of ' + d.totalPages;
    q('#speech').textContent = '“' + d.currentPage + ' pages into your little story.”';
    q('#next').disabled = d.currentPage === d.totalPages;
    q('#restore').disabled = !saved;
    if (message !== undefined) q('#status').textContent = message;
  }
  q('#total').addEventListener('input', () => render());
  q('#total').addEventListener('change', () => {
    q('#total').value = total();
    render();
  });
  q('#current').addEventListener('input', () => render());
  q('#next').addEventListener('click', () => {
    q('#current').value = Number(q('#current').value) + 1;
    render('Moved to the next page.');
  });
  q('#save').addEventListener('click', () => {
    saved = data();
    render('Saved mark for local session.');
  });
  q('#restore').addEventListener('click', () => {
    q('#title').value = saved.title;
    q('#total').value = saved.totalPages;
    q('#current').max = saved.totalPages;
    q('#current').value = saved.currentPage;
    render('Restored saved mark.');
  });
  q('#export').addEventListener('click', () => {
    const d = data(),
      u = URL.createObjectURL(
        new Blob([JSON.stringify(d, null, 2) + '\n'], { type: 'application/json' })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'yume-reading-mark.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Reading mark downloaded.';
  });
  render('Choose your page.');
})();
