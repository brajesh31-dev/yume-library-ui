(() => {
  const root = document.querySelector('#press'),
    q = (s) => root.querySelector(s);
  function render() {
    const name = q('#name').value.trim() || 'My little library',
      ink = q('#ink').value,
      motif = q('#motif').value,
      style = q('#border-style').value,
      t = q('#owner');
    t.textContent = name;
    t.removeAttribute('textLength');
    t.removeAttribute('lengthAdjust');
    if (t.getComputedTextLength() > 340) {
      t.setAttribute('textLength', '340');
      t.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
    t.setAttribute('fill', ink);
    q('#motif-use').setAttribute('href', '#' + motif);
    q('#motif-use').setAttribute('stroke', ink);
    q('#border').setAttribute('stroke', ink);
    q('#border').setAttribute('stroke-dasharray', style === 'dotted' ? '3 5' : 'none');
    q('#speech').textContent = '“A bookplate for ' + name + '. ”';
    q('#card-title').textContent = 'Decorative bookplate for ' + name;
    q('#status').textContent = 'Bookplate proof ready.';
  }
  ['name', 'ink'].forEach((id) => q('#' + id).addEventListener('input', render));
  ['motif', 'border-style'].forEach((id) => q('#' + id).addEventListener('change', render));
  q('#reset').addEventListener('click', () => {
    q('#name').value = 'My little library';
    q('#ink').value = '#874d58';
    q('#motif').value = 'leaf';
    q('#border-style').value = 'solid';
    render();
  });
  q('#export').addEventListener('click', () => {
    const svg = new XMLSerializer().serializeToString(q('#card')),
      u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'yume-bookplate.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
    q('#status').textContent = 'Decorative SVG downloaded.';
  });
  render();
})();
