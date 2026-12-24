(() => {
  const root = document.querySelector('#notes'),
    q = (s) => root.querySelector(s);
  let next = 3,
    editing = null,
    entries = [
      {
        id: 1,
        book: 'Example: The little library',
        page: 1,
        text: 'Original example: a quiet room can change the pace of a story.'
      },
      {
        id: 2,
        book: 'Example: Lanterns at Dawn',
        page: 12,
        text: 'Original example: note the warm light in the scene.'
      }
    ],
    removed = [];
  function reset() {
    editing = null;
    q('#form').reset();
    q('#form-title').textContent = 'New margin note';
    q('#save').textContent = 'Add note';
    q('#cancel').hidden = true;
  }
  function edit(e) {
    editing = e.id;
    q('#book').value = e.book;
    q('#page').value = e.page ?? '';
    q('#text').value = e.text;
    q('#form-title').textContent = 'Edit margin note';
    q('#save').textContent = 'Save edit';
    q('#cancel').hidden = false;
    q('#book').focus();
    q('#status').textContent = 'Editing note ' + e.id + '.';
  }
  function render(message) {
    const term = q('#search').value.trim().toLowerCase(),
      filtered = entries.filter((x) =>
        [x.book, x.page ?? '', x.text].join(' ').toLowerCase().includes(term)
      );
    q('#entries').replaceChildren();
    filtered.forEach((e) => {
      const article = document.createElement('article'),
        h = document.createElement('h3'),
        p = document.createElement('p'),
        small = document.createElement('small'),
        actions = document.createElement('div'),
        b = document.createElement('button'),
        remove = document.createElement('button');
      article.className = 'entry';
      article.dataset.id = e.id;
      h.textContent = e.book;
      small.textContent = e.page === null ? 'NO PAGE' : 'PAGE ' + e.page;
      p.textContent = e.text;
      actions.className = 'actions';
      b.type = remove.type = 'button';
      b.textContent = 'Edit';
      remove.textContent = 'Remove';
      b.setAttribute('aria-label', 'Edit note ' + e.id);
      remove.setAttribute('aria-label', 'Remove note ' + e.id);
      b.addEventListener('click', () => edit(e));
      remove.addEventListener('click', () => {
        const index = entries.findIndex((x) => x.id === e.id);
        removed.push({ entry: entries[index], index });
        entries.splice(index, 1);
        if (editing === e.id) reset();
        render('Removed note ' + e.id + '.');
      });
      actions.append(b, remove);
      article.append(h, small, p, actions);
      q('#entries').append(article);
    });
    q('#count').textContent = filtered.length + ' / ' + entries.length + ' NOTES';
    q('#speech').textContent = '“' + entries.length + ' little reflections saved here.”';
    q('#undo').disabled = !removed.length;
    q('#download').disabled = !entries.length;
    if (message !== undefined) q('#status').textContent = message;
  }
  q('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const book = q('#book').value.trim(),
      text = q('#text').value.trim(),
      page = q('#page').value === '' ? null : Number(q('#page').value);
    if (!book || !text || (page !== null && (!Number.isInteger(page) || page < 0 || page > 2000))) {
      q('#status').textContent = 'Enter a book and your own reflection.';
      return;
    }
    const existing = editing !== null,
      item = { id: existing ? editing : next++, book, page, text };
    if (existing) entries = entries.map((x) => (x.id === editing ? item : x));
    else entries.push(item);
    reset();
    q('#search').value = '';
    render((existing ? 'Edited' : 'Added') + ' note ' + item.id + '.');
  });
  q('#cancel').addEventListener('click', () => {
    reset();
    render('Edit cancelled.');
  });
  q('#search').addEventListener('input', () => render());
  q('#undo').addEventListener('click', () => {
    const { entry, index } = removed.pop();
    entries.splice(Math.min(index, entries.length), 0, entry);
    q('#search').value = '';
    render('Restored note ' + entry.id + '.');
  });
  q('#download').addEventListener('click', () => {
    const data =
        [
          'YUME LIBRARY / LOCAL READING NOTES',
          ...entries.map(
            (e) =>
              '\nNOTE ' +
              e.id +
              ' / ' +
              e.book +
              (e.page === null ? '' : ' / PAGE ' + e.page) +
              '\n' +
              e.text
          )
        ].join('\n') + '\n',
      u = URL.createObjectURL(new Blob([data], { type: 'text/plain;charset=utf-8' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'yume-margin-notes.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Downloaded ' + entries.length + ' notes.';
  });
  render('Add your own reflection.');
})();
