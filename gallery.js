(() => {
  const chapters = [
    [
      'shelf-index',
      'Shelf Index',
      'Fictional catalog',
      'Search titles and authors, filter genres, sort and favorite actual book spines.',
      'shelf-librarian.webp'
    ],
    [
      'page-marker',
      'Ribbon Mark',
      'Reading progress',
      'Change actual page counts, save and restore a local bookmark, export JSON.',
      'window-reader.webp'
    ],
    [
      'loan-desk',
      'Loan Slip',
      'Calendar model',
      'Create a fictional loan with calculated due date, return and undo.',
      'loan-librarian.webp'
    ],
    [
      'reading-desk',
      'Reading Lamp',
      'Typography',
      'Set actual font, size, line spacing, width and paper theme; export CSS.',
      'typography-reader.webp'
    ],
    [
      'bookplate',
      'Bookplate Press',
      'Vector bookplate',
      'Personalize a decorative original emblem and download its SVG.',
      'bookplate-artist.webp'
    ],
    [
      'reading-notes',
      'Margin Notes',
      'Local reflections',
      'Write, edit, search and export your own reading notes.',
      'margin-writer.webp'
    ],
    ["jacket-margin-proof", "Jacket Margin Proof", "Print / geometry", "Calculate usable cover rectangle after symmetric paper trim.", "jacket-margin-proof.webp"],
    ["signature-sheet-count", "Signature Sheet Count", "Print / arithmetic", "Calculate whole toy booklet signatures and blank paper slots.", "signature-sheet-count.webp"],
    ["paper-swatch-index", "Paper Swatch Index", "Archive / paper", "Filter fixed sample paper swatch labels by shade and literal title.", "paper-swatch-index.webp"],
    ["archive-stamp-pages", "Archive Stamp Pages", "Archive / paper", "Decorate eight local paper pages with named motif and undo.", "archive-stamp-pages.webp"],
    ["archive-label-ordinal", "Archive Label Ordinal", "Archive / paper", "Sort a static set of fictional paper labels alphabetically or by ordinal.", "archive-label-ordinal.webp"],
    ["catalog-card-grid", "Catalog Card Grid", "Print / layout", "Arrange fictional catalog card proof in rectangular grid.", "catalog-card-grid.webp"],
    ["binding-ribbon-allocation", "Binding Ribbon Allocation", "Print / arithmetic", "Allocate decorative paper ribbon length between two motifs and remainder.", "binding-ribbon-allocation.webp"],
    ["spine-ink-sample", "Spine Ink Sample", "Print / ornament", "Interpolate three-channel digital spine color between two fixed swatches.", "spine-ink-sample.webp"],
    ["pagination-proof", "Pagination Proof", "Print / arithmetic", "Display correct start and end page range for a selected mock print section.", "pagination-proof.webp"],
    ["chapter-caption-sequence", "Chapter Caption Sequence", "Puzzle / ornament", "Reorder three original paper-work captions and check sample sequence.", "chapter-caption-sequence.webp"],
    ["emblem-motif-pairs", "Emblem Motif Pairs", "Puzzle / ornament", "Match three pairs of abstract paper motif cards.", "emblem-motif-pairs.webp"],
    ["journal-label-checklist", "Journal Label Checklist", "Archive / paper", "Mark fixed fictional journal design checklist and clear flags.", "journal-label-checklist.webp"],
    ["repair-paper-stock", "Repair Paper Stock", "Archive / arithmetic", "Compare fictional sheet storage count and spare capacity.", "repair-paper-stock.webp"],
    ["folio-digit-total", "Folio Digit Total", "Archive / arithmetic", "Compute a toy sum of four decorative sample digits.", "folio-digit-total.webp"],
    ["archive-strip-remainder", "Archive Strip Remainder", "Print / arithmetic", "Count whole narrow strips from a sample paper sheet and remainder.", "archive-strip-remainder.webp"],
    ["archive-caption-notes", "Archive Caption Notes", "Archive / paper", "Add, remove and restore purely fictional decorative paper captions.", "archive-caption-notes.webp"],
    ["exhibit-emblem-conflict", "Exhibit Emblem Conflict", "Archive / paper", "Compare two exhibit paper emblem choices and mark duplicate conflict.", "exhibit-emblem-conflict.webp"],
    ["paper-ribbon-comparison", "Paper Ribbon Comparison", "Print / geometry", "Compare two decorative paper ribbon lengths and signed difference.", "paper-ribbon-comparison.webp"],
    ["archive-label-plate-fit", "Archive Label Plate Fit", "Print / geometry", "Check whether sample paper label fits a plate with optional rotation.", "archive-label-plate-fit.webp"]
  ];
  const q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    observer = null;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    c.dataset.active = String(ch[0] === active);
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original ' + ch[1] + ' manga chapter illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try chapter';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.setAttribute('aria-pressed', String(ch[0] === active));
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    nodes.forEach(({ ch, c }) => {
      const match = ch.slice(0, 4).join(' ').toLowerCase().includes(term);
      c.hidden = !match;
      c.style.display = match ? '' : 'none';
      if (match) count++;
    });
    q('#count').textContent =
      count + ' ' + (count === 1 ? 'chapter' : 'chapters') + (term ? ' found' : '');
  });
  // The public collection index is separate from the six local chapter cards.
  // Filter existing static links; never interpret search text as markup or a URL.
  const collectionSearch = q('#collection-search');
  const collectionGroup = q('#collection-group');
  const collectionReset = q('#collection-reset');
  const collectionSections = [...document.querySelectorAll('.collection-wave')];
  const normalizeSearch = (value) =>
    value
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  const collectionItems = collectionSections.flatMap((section) =>
    [...section.querySelectorAll('[data-library]')].map((element) => ({
      element,
      group: section.id === 'collection-original' ? 'original' : 'trending',
      searchable: normalizeSearch(element.dataset.library + ' ' + element.textContent),
      controls: Number(element.dataset.controls)
    }))
  );
  function filterCollection() {
    const terms = normalizeSearch(collectionSearch.value).split(' ').filter(Boolean);
    let count = 0;
    let controls = 0;
    for (const item of collectionItems) {
      const inGroup = collectionGroup.value === 'all' || collectionGroup.value === item.group;
      const match = inGroup && terms.every((term) => item.searchable.includes(term));
      item.element.hidden = !match;
      if (match) {
        count++;
        controls += item.controls;
      }
    }
    for (const section of collectionSections) {
      section.hidden = !section.querySelector('[data-library]:not([hidden])');
    }
    q('#collection-count').textContent =
      count + (count === 1 ? ' library' : ' libraries') + ' · ' +
      controls.toLocaleString('en-US') + (controls === 1 ? ' control' : ' controls');
    q('#collection-empty').hidden = count !== 0;
  }
  collectionSearch.addEventListener('input', filterCollection);
  collectionGroup.addEventListener('change', filterCollection);
  collectionReset.addEventListener('click', () => {
    collectionSearch.value = '';
    collectionGroup.value = 'all';
    filterCollection();
    collectionSearch.focus();
  });
  filterCollection();
  function fit() {
    try {
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const main = doc.querySelector('main');
      const h = Math.max(
        450,
        Math.ceil(main ? main.getBoundingClientRect().height : doc.body.scrollHeight)
      );
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2) iframe.style.height = h + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const main = doc.querySelector('main');
      if (main) main.style.minHeight = '0';
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(main || doc.body);
      doc.querySelectorAll('img').forEach((img) => img.addEventListener('load', fit));
    } catch {}
  });
  window.addEventListener('resize', fit);
})();
