(() => {
  const root = document.querySelector('#loans'),
    q = (s) => root.querySelector(s),
    books = ['Lanterns at Dawn', 'Moon in the Pocket', 'The Paper Key', 'The Quiet Window'],
    loans = new Map(),
    history = [];
  function dateAdd(date, days) {
    const d = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(d.getTime())) return null;
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().split('T')[0];
  }
  function render(message) {
    q('#book').replaceChildren();
    books.forEach((name) => {
      const o = document.createElement('option');
      o.value = name;
      o.textContent = name;
      o.disabled = loans.has(name);
      q('#book').append(o);
    });
    q('#book').value = books.find((name) => !loans.has(name)) || '';
    q('#checkout').disabled = loans.size === books.length;
    q('#slips').replaceChildren();
    loans.forEach((l, name) => {
      const row = document.createElement('article'),
        h = document.createElement('h3'),
        p = document.createElement('p'),
        b = document.createElement('button');
      row.className = 'slip';
      h.textContent = name;
      p.textContent = 'CHECKOUT ' + l.date + ' / DUE ' + l.due + ' / ' + l.days + ' DAYS';
      b.type = 'button';
      b.textContent = 'Return model book';
      b.setAttribute('aria-label', 'Return ' + name);
      b.addEventListener('click', () => {
        history.push({ name, ...l });
        loans.delete(name);
        render('Returned ' + name + '.');
      });
      row.append(h, p, b);
      q('#slips').append(row);
    });
    q('#count').textContent = loans.size + ' / ' + books.length + ' LOANS';
    q('#speech').textContent = '“' + loans.size + ' fictional stories on loan.”';
    q('#undo').disabled = !history.length || loans.has(history.at(-1)?.name);
    q('#download').disabled = !loans.size;
    if (message !== undefined) q('#status').textContent = message;
  }
  q('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = q('#book').value,
      date = q('#date').value,
      days = Number(q('#days').value),
      due = dateAdd(date, days);
    if (!books.includes(name) || loans.has(name) || !due) {
      q('#status').textContent = 'Choose an available model book and valid date.';
      return;
    }
    loans.set(name, { date, days, due });
    render('Created fictional loan, due ' + due + '.');
  });
  q('#undo').addEventListener('click', () => {
    const { name, ...l } = history.pop();
    loans.set(name, l);
    render('Restored previous loan.');
  });
  q('#download').addEventListener('click', () => {
    const entries = [...loans].map(([name, l]) => ({ name, ...l })),
      u = URL.createObjectURL(
        new Blob([JSON.stringify({ fictional: true, entries }, null, 2) + '\n'], {
          type: 'application/json'
        })
      ),
      a = document.createElement('a');
    a.href = u;
    a.download = 'yume-loan-slips.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Model loan slips downloaded.';
  });
  render('Choose a fictional book.');
})();
