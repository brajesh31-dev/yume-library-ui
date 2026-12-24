(() => {
  const root = document.querySelector('#desk'),
    q = (s) => root.querySelector(s),
    fonts = { serif: 'Georgia, serif', sans: 'Arial, sans-serif', mono: 'ui-monospace, monospace' },
    themes = {
      paper: { name: 'Warm paper', bg: '#f8ebcc', fg: '#463c35' },
      night: { name: 'Night', bg: '#22252e', fg: '#f4e9d3' },
      contrast: { name: 'High contrast', bg: '#ffffff', fg: '#161616' }
    };
  function render() {
    const size = Number(q('#size').value),
      line = Number(q('#line').value),
      width = Number(q('#width').value),
      font = fonts[q('#font').value],
      theme = themes[q('#theme').value],
      text = q('#text');
    text.style.fontSize = size + 'px';
    text.style.lineHeight = line;
    text.style.maxWidth = width + 'ch';
    text.style.fontFamily = font;
    q('#sheet').dataset.theme = q('#theme').value;
    q('#size-out').textContent = size + ' px';
    q('#line-out').textContent = line.toFixed(1) + '×';
    q('#width-out').textContent = width + ' ch';
    q('#theme-label').textContent = theme.name.toUpperCase();
    q('#speech').textContent = '“' + theme.name + ', ' + size + ' pixel type.”';
    q('#status').textContent = 'Reading display updated.';
    return { size, line, width, font, theme };
  }
  ['size', 'line', 'width'].forEach((id) => q('#' + id).addEventListener('input', render));
  ['font', 'theme'].forEach((id) => q('#' + id).addEventListener('change', render));
  q('#reset').addEventListener('click', () => {
    q('#size').value = 18;
    q('#line').value = 1.6;
    q('#width').value = 44;
    q('#font').value = 'serif';
    q('#theme').value = 'paper';
    render();
  });
  q('#download').addEventListener('click', () => {
    const { size, line, width, font, theme } = render(),
      css =
        '.reader-sheet { background: ' +
        theme.bg +
        '; color: ' +
        theme.fg +
        '; }\n.reader-text { font-family: ' +
        font +
        '; font-size: ' +
        size +
        'px; line-height: ' +
        line +
        '; max-width: ' +
        width +
        'ch; margin-inline: auto; }\n',
      u = URL.createObjectURL(new Blob([css], { type: 'text/css' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'yume-reading-display.css';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Reading CSS downloaded.';
  });
  render();
})();
