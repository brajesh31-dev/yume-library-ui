(() => {
  const root = document.querySelector('#shelf'),
    q = (s) => root.querySelector(s),
    books = [
      { id: 1, title: 'Lanterns at Dawn', author: 'Aria Moss', genre: 'Fantasy', pages: 180 },
      { id: 2, title: 'The Quiet Window', author: 'Lio Reed', genre: 'Slice of life', pages: 96 },
      { id: 3, title: 'Moon in the Pocket', author: 'Aria Moss', genre: 'Fantasy', pages: 124 },
      { id: 4, title: 'The Paper Key', author: 'Nori Ash', genre: 'Mystery', pages: 212 },
      { id: 5, title: 'Tea by the Door', author: 'Mina Elm', genre: 'Slice of life', pages: 78 },
      { id: 6, title: 'The Unwritten Map', author: 'Nori Ash', genre: 'Mystery', pages: 160 }
    ],
    favorites = new Set([2]);
  function render() {
    const term = q('#search').value.trim().toLowerCase(),
      genre = q('#genre').value,
      only = q('#favorites').checked,
      sort = q('#sort').value,
      filtered = books
        .filter(
          (b) =>
            (!genre || b.genre === genre) &&
            (!only || favorites.has(b.id)) &&
            [b.title, b.author].join(' ').toLowerCase().includes(term)
        )
        .sort((a, b) => (sort === 'pages' ? a.pages - b.pages : a.title.localeCompare(b.title)));
    q('#books').replaceChildren();
    filtered.forEach((b) => {
      const art = document.createElement('article'),
        h = document.createElement('h3'),
        p = document.createElement('p'),
        btn = document.createElement('button');
      art.className = 'book';
      art.dataset.genre = b.genre;
      art.dataset.id = b.id;
      h.textContent = b.title;
      p.textContent = b.author + ' · ' + b.pages + ' pp · ' + b.genre;
      btn.type = 'button';
      btn.textContent = favorites.has(b.id) ? '★ Favorite' : '☆ Favorite';
      btn.setAttribute('aria-label', 'Favorite ' + b.title);
      btn.setAttribute('aria-pressed', String(favorites.has(b.id)));
      btn.addEventListener('click', () => {
        favorites.has(b.id) ? favorites.delete(b.id) : favorites.add(b.id);
        render();
      });
      art.append(h, p, btn);
      q('#books').append(art);
    });
    q('#count').textContent = filtered.length + ' / ' + books.length + ' BOOKS';
    q('#speech').textContent = '“' + filtered.length + ' little stories on the shelf.”';
    q('#status').textContent = filtered.length
      ? filtered.length + ' fictional titles match.'
      : 'No fictional titles match.';
  }
  q('#search').addEventListener('input', render);
  ['genre', 'sort', 'favorites'].forEach((id) => q('#' + id).addEventListener('change', render));
  q('#clear').addEventListener('click', () => {
    q('#search').value = '';
    q('#genre').value = '';
    q('#sort').value = 'title';
    q('#favorites').checked = false;
    render();
  });
  render();
})();
