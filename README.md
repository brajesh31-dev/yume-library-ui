# Yume Library UI — Walnut Paper Anthology

![Original illustrated walnut paper anthology cover](art/library-cover.webp)

**Edition 1: 25 independently functioning source controls · 26 original generated manga illustrations · static local software with no runtime dependencies**

**Maintained source edition: 25 existing controls (six original reading models and nineteen existing paper/record/puzzle models). Current maintenance preserves this scope, rather than expanding the collection. The frozen historical directory snapshot at 13:05:29 UTC on 25 December 2026 contains 41 public galleries with 1,157 interactive controls; the preceding 10:40:14 UTC snapshot contains 1,129. These dated directory totals are not current collection-wide counts or proof of the current Pages deployment.**

[Live gallery](https://brajesh31-dev.github.io/yume-library-ui/) · [Source repository](https://github.com/brajesh31-dev/yume-library-ui)

This original collection is framed as peaceful walnut paper anthology: an illustrated fictional print workshop, book-jacket designs, label records, print dimensions, decorative geometry and quiet puzzles. The ink blue, burgundy, brass and parchment palette evokes cozy walnut library manga stationery without reproducing official frames, logos or dialogue. The original generated illustrations are scene context, not substitutes for interaction. Each component runs independently as native HTML, CSS and JavaScript. The project contains no combat, hazardous instruction, actual loans, protected text, personal reading records or real service actions.

This independent fictional library manga collection uses original generated illustrations. The code-only distribution excludes every raster illustration even though the source is original. No real library organization, affiliation, credential or endorsement is implied.

## Contents

- [Explore the walnut paper anthology](#explore-the-walnut-paper-anthology)
- [Run locally and integrate](#run-locally-and-integrate)
- [Component catalog](#component-catalog)
- [Architecture and verification](#architecture-and-verification)
- [Accessibility and design](#accessibility-and-design)
- [Security and release boundaries](#security-and-release-boundaries)
- [Developer documentation](#developer-documentation)

## Explore the walnut paper anthology

![Original illustrated library shelf scene](shelf-index/assets/shelf-librarian.webp)

Begin with **Shelf Index**, one of the six original fictional local models. Search for aria moss to see two of six invented titles, then reset filters. In Jacket Margin Proof, choose width100 mm, height80 mm and trim10 mm to see 4800 square millimeters. In Pagination Proof, select a group beyond the fictional total and observe explicit empty-state feedback.

The catalog groups independent interactions across the original six reading models and nineteen existing paper/record/puzzle models. The gallery supports native search text, counts and a same-origin embedded preview. Select a card's Try chapter action to load its real standalone page, or open the standalone link in a separate browser. Every page can be used independently. No cross-component record store or account is required.

Original illustrations frame the live model but never act as input validation. The source is intended for learning local state, native form behavior, selection, arithmetic, constraint handling, SVG geometry, and explicit local export. Numerical examples are fictional model units or decorative arithmetic, not actual travel, nutrition, safety, engineering or financial instructions.

## Run locally and integrate

Clone the public repository or download its source archive. To use executable embedding examples, run a local static server restricted to loopback:

```sh
git clone https://github.com/brajesh31-dev/yume-library-ui.git
cd yume-library-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and select a chapter. Standalone component HTML can also be opened from disk. Fixture-backed examples need same-origin HTTP to load the local scenario JSON. Press Run sample when Ready appears; it applies native events into the actual component iframe and checks the specified live model. Reload panel before repeating. Each independent component provides a local operating guide, state contract, keyboard review, integration directions, design token inventory, QA check, API selector documentation and troubleshooting case.

All 26 illustrated source manifests (root plus 25 components) are private to avoid accidental registry publication. The following commands are for local source archives, which retain artwork and are not code-only distribution files. Use an isolated temporary installation directory; offline archive installation does not contact a public registry. For example:

```sh
npm pack . --offline --ignore-scripts --pack-destination /tmp
# In a separate local test directory, install the exact generated archive:
npm install --offline --ignore-scripts /tmp/brajesh31-dev-yume-library-ui-0.1.0.tgz
```

For original-software distribution, a separate reviewed staging allowlist includes exact eligible original chapter JavaScript, CSS and TypeScript declaration files, with package metadata and software notices; it excludes chapter and gallery HTML, all artwork/media and generated decorative replacements. Retain original-software attribution and license boundaries and verify exact archive bytes independently. The code-only archive is software for an authorized consumer-provided markup integration, not the illustrated standalone gallery. The planned coordinates keep the existing source names and version 0.1.0 where eligible; this does not establish that the name/version has been published or that a full-source archive is eligible. Consult the distribution inventory in the forthcoming `docs/DISTRIBUTION.md`, together with [Installation](docs/INSTALLATION.md) and [Release](docs/RELEASE.md). Once an authorized maintainer actually publishes an eligible corresponding code-only version to GitHub Packages and you authenticate for that registry:

```sh
npm install @brajesh31-dev/yume-library-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a conditional command, not a claim of publication. The 25 catalog commands below are likewise source-manifest coordinates, conditional on actual eligible archive publication, package visibility and authentication. Check the authoritative release inventory for the exact artifact and current registry availability before installing; absence of a published version is not an installation failure in the source. Never publish the private illustrated source or any archive to npmjs.org. A local archive can be installed without registry access. Each chapter has its own local source install directions in its guide.

## Component catalog

Each entry below links the illustration, actual standalone implementation, source-specific state/accessibility guide and executable example. Expected fixture outcomes come from the actual source and existing browser assertions; static checks alone do not establish browser passing status. All package coordinates are conditional, as explained in the installation section; the illustrated demonstration remains a separate source edition.

### Fictional catalog

#### Shelf Index

<img src="shelf-index/assets/shelf-librarian.webp" width="225" alt="Original Shelf Index walnut paper anthology scene">

Search invented titles and authors, filter and sort static sample spines. Fixed invented book array filtered by literal case-insensitive search and exact genre; sort changes order without mutating source. Favorite flags stay local and reset restores filters. Enter aria moss into search, observe two of six fictional titles. Reset filters restores six. Expected representative result: **2 / 6 BOOKS**. Original invented catalog only, never actual reading history or protected text.

[Standalone](shelf-index/index.html) · [Complete guide](shelf-index/README.md) · [Example](shelf-index/examples/index.html) · [API](shelf-index/API.md)

`npm install @brajesh31-dev/yume-shelf-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Reading progress

#### Ribbon Mark

<img src="page-marker/assets/window-reader.webp" width="225" alt="Original Ribbon Mark walnut paper anthology scene">

Change model page counts and save/restore fictional sample marker. Current modeled page divided by bounded total produces percentage. Saved snapshot includes fictional title and page, restored by named action. Clamp when total falls below current. Set total200 current50; read 25.0% READ; use only imaginary progress. Expected representative result: **25.0% READ**. Local fictional sample reading progress, not real reading behavior or record.

[Standalone](page-marker/index.html) · [Complete guide](page-marker/README.md) · [Example](page-marker/examples/index.html) · [API](page-marker/API.md)

`npm install @brajesh31-dev/yume-page-marker@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Calendar model

#### Loan Slip

<img src="loan-desk/assets/loan-librarian.webp" width="225" alt="Original Loan Slip walnut paper anthology scene">

Create a fictional loan with calculated due date, return and undo. Fixed invented books, local map of sample loans, and date addition on UTC midnight. Return removes one object, undo restores; available options derived from map. Use imaginary date 2028-02-25 and seven days, create model loan; one of four loan records. Return and undo. Expected representative result: **1 / 4 LOANS**. A date toy exercise, not real loans, reservations, readers or library services.

[Standalone](loan-desk/index.html) · [Complete guide](loan-desk/README.md) · [Example](loan-desk/examples/index.html) · [API](loan-desk/API.md)

`npm install @brajesh31-dev/yume-loan-desk@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Typography

#### Reading Lamp

<img src="reading-desk/assets/typography-reader.webp" width="225" alt="Original Reading Lamp walnut paper anthology scene">

Set local font, size, spacing, width and paper display. Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices. Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text. Expected representative result: **24 px**. Original sample reading display only; no protected text, reading logs or external data.

[Standalone](reading-desk/index.html) · [Complete guide](reading-desk/README.md) · [Example](reading-desk/examples/index.html) · [API](reading-desk/API.md)

`npm install @brajesh31-dev/yume-reading-desk@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Vector bookplate

#### Bookplate Press

<img src="bookplate/assets/bookplate-artist.webp" width="225" alt="Original Bookplate Press walnut paper anthology scene">

Personalize an original decorative local emblem. Decorative owner label assigned as text; predefined motif toggles and ink/border settings derive artwork. Existing runtime unchanged, no new SVG remote sources. Set fictional label Moon paper; owner text becomes Moon paper. Try only imaginary text. Expected representative result: **Moon paper**. Original decorative paper emblem only; no ownership credential, protected art or personal records.

[Standalone](bookplate/index.html) · [Complete guide](bookplate/README.md) · [Example](bookplate/examples/index.html) · [API](bookplate/API.md)

`npm install @brajesh31-dev/yume-bookplate@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Local reflections

#### Margin Notes

<img src="reading-notes/assets/margin-writer.webp" width="225" alt="Original Margin Notes walnut paper anthology scene">

Write, edit, search and export fictional sample notes. Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only. Search nonexistent fictional sample for zero of two notes; clear to restore both. Never use real private reading notes. Expected representative result: **0 / 2 NOTES**. Imaginary sample notes only, no actual reading records, protected excerpts or external services.

[Standalone](reading-notes/index.html) · [Complete guide](reading-notes/README.md) · [Example](reading-notes/examples/index.html) · [API](reading-notes/API.md)

`npm install @brajesh31-dev/yume-reading-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Print / geometry

#### Jacket Margin Proof

<img src="jacket-margin-proof/assets/jacket-margin-proof.webp" width="225" alt="Original Jacket Margin Proof walnut paper anthology scene">

Calculate usable cover rectangle after symmetric paper trim. Width and height each subtract twice the same trim; positive remaining sides required before area. Set width100, height80, trim10: 4800 mm². Reduce width20 at trim10: invalid. Expected representative result: **4800 mm²**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](jacket-margin-proof/index.html) · [Complete guide](jacket-margin-proof/README.md) · [Example](jacket-margin-proof/examples/index.html) · [API](jacket-margin-proof/API.md)

`npm install @brajesh31-dev/yume-jacket-margin-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Paper Ribbon Comparison

<img src="paper-ribbon-comparison/assets/paper-ribbon-comparison.webp" width="225" alt="Original Paper Ribbon Comparison walnut paper anthology scene">

Compare two decorative paper ribbon lengths and signed difference. Signed difference identifies longer ribbon; zero yields equal; absolute value displays magnitude. First50 second70:20 mm second longer. Both50 equal. Expected representative result: **20 mm second longer**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](paper-ribbon-comparison/index.html) · [Complete guide](paper-ribbon-comparison/README.md) · [Example](paper-ribbon-comparison/examples/index.html) · [API](paper-ribbon-comparison/API.md)

`npm install @brajesh31-dev/yume-paper-ribbon-comparison@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Archive Label Plate Fit

<img src="archive-label-plate-fit/assets/archive-label-plate-fit.webp" width="225" alt="Original Archive Label Plate Fit walnut paper anthology scene">

Check whether sample paper label fits a plate with optional rotation. Fixed toy plate40×65, width and height orientation swaps when rotated; both inclusive limits required. Default60×30 does not fit; rotate to30×60 fits. Increase original width70, rotated height70 invalid. Expected representative result: **Fits plate**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](archive-label-plate-fit/index.html) · [Complete guide](archive-label-plate-fit/README.md) · [Example](archive-label-plate-fit/examples/index.html) · [API](archive-label-plate-fit/API.md)

`npm install @brajesh31-dev/yume-archive-label-plate-fit@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Print / arithmetic

#### Signature Sheet Count

<img src="signature-sheet-count/assets/signature-sheet-count.webp" width="225" alt="Original Signature Sheet Count walnut paper anthology scene">

Calculate whole toy booklet signatures and blank paper slots. Ceiling division returns signature count, allocated slots minus requested page count gives blanks. Positive enumerated divisor. Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero. Expected representative result: **3 signatures / 3 blanks**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](signature-sheet-count/index.html) · [Complete guide](signature-sheet-count/README.md) · [Example](signature-sheet-count/examples/index.html) · [API](signature-sheet-count/API.md)

`npm install @brajesh31-dev/yume-signature-sheet-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Binding Ribbon Allocation

<img src="binding-ribbon-allocation/assets/binding-ribbon-allocation.webp" width="225" alt="Original Binding Ribbon Allocation walnut paper anthology scene">

Allocate decorative paper ribbon length between two motifs and remainder. Two independent integer allocations subtract from fixed 30cm; negative remainder is explicit conflict. Set rose12 blue9; nine cm remain. Both30 means over30. Expected representative result: **9 cm remaining**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](binding-ribbon-allocation/index.html) · [Complete guide](binding-ribbon-allocation/README.md) · [Example](binding-ribbon-allocation/examples/index.html) · [API](binding-ribbon-allocation/API.md)

`npm install @brajesh31-dev/yume-binding-ribbon-allocation@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Pagination Proof

<img src="pagination-proof/assets/pagination-proof.webp" width="225" alt="Original Pagination Proof walnut paper anthology scene">

Display correct start and end page range for a selected mock print section. One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid. Choose total21, per8, group3: 17–21. Group4 reports no such group. Expected representative result: **17–21**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](pagination-proof/index.html) · [Complete guide](pagination-proof/README.md) · [Example](pagination-proof/examples/index.html) · [API](pagination-proof/API.md)

`npm install @brajesh31-dev/yume-pagination-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Archive Strip Remainder

<img src="archive-strip-remainder/assets/archive-strip-remainder.webp" width="225" alt="Original Archive Strip Remainder walnut paper anthology scene">

Count whole narrow strips from a sample paper sheet and remainder. Floor division yields complete equal strips; positive divisor modulus remains unused width. Set 83 and 12: six strips and eleven mm left. Set 60 and 12: zero left. Expected representative result: **6 strips / 11 mm left**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](archive-strip-remainder/index.html) · [Complete guide](archive-strip-remainder/README.md) · [Example](archive-strip-remainder/examples/index.html) · [API](archive-strip-remainder/API.md)

`npm install @brajesh31-dev/yume-archive-strip-remainder@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Archive / paper

#### Paper Swatch Index

<img src="paper-swatch-index/assets/paper-swatch-index.webp" width="225" alt="Original Paper Swatch Index walnut paper anthology scene">

Filter fixed sample paper swatch labels by shade and literal title. Fixed sample array; case-insensitive substring and exact shade intersection, no deletion or storage. Choose Blue and search River, one matching swatch. Unknown query gives zero. Expected representative result: **1 SWATCHES**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](paper-swatch-index/index.html) · [Complete guide](paper-swatch-index/README.md) · [Example](paper-swatch-index/examples/index.html) · [API](paper-swatch-index/API.md)

`npm install @brajesh31-dev/yume-paper-swatch-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Archive Stamp Pages

<img src="archive-stamp-pages/assets/archive-stamp-pages.webp" width="225" alt="Original Archive Stamp Pages walnut paper anthology scene">

Decorate eight local paper pages with named motif and undo. Eight optional motif cells, toggle add/clear, full board snapshot before each change; undo restores previous eight states. Stamp page1 Leaf and page2 Moon; undo returns exactly one stamped. Expected representative result: **1/8 MARKED**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](archive-stamp-pages/index.html) · [Complete guide](archive-stamp-pages/README.md) · [Example](archive-stamp-pages/examples/index.html) · [API](archive-stamp-pages/API.md)

`npm install @brajesh31-dev/yume-archive-stamp-pages@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Archive Label Ordinal

<img src="archive-label-ordinal/assets/archive-label-ordinal.webp" width="225" alt="Original Archive Label Ordinal walnut paper anthology scene">

Sort a static set of fictional paper labels alphabetically or by ordinal. Sort copied array by title or integer ordinal. Original source array remains stable. Select ordinal; Leaf slip / 1 first. Title order first Aurora card / 8. Expected representative result: **Leaf slip / 1**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](archive-label-ordinal/index.html) · [Complete guide](archive-label-ordinal/README.md) · [Example](archive-label-ordinal/examples/index.html) · [API](archive-label-ordinal/API.md)

`npm install @brajesh31-dev/yume-archive-label-ordinal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Journal Label Checklist

<img src="journal-label-checklist/assets/journal-label-checklist.webp" width="225" alt="Original Journal Label Checklist walnut paper anthology scene">

Mark fixed fictional journal design checklist and clear flags. Five fixed checkbox flags; derived count and clear action, not reading progress or real records. Mark Cover label and Ink swatch; two ready. Clear zero. Expected representative result: **2/5 READY**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](journal-label-checklist/index.html) · [Complete guide](journal-label-checklist/README.md) · [Example](journal-label-checklist/examples/index.html) · [API](journal-label-checklist/API.md)

`npm install @brajesh31-dev/yume-journal-label-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Archive Caption Notes

<img src="archive-caption-notes/assets/archive-caption-notes.webp" width="225" alt="Original Archive Caption Notes walnut paper anthology scene">

Add, remove and restore purely fictional decorative paper captions. Local sample caption records, increasing ID, trimmed text; removed full object pushed history and restored in ID order. Add Moon paper, remove ID2, undo returns two captions. Empty caption rejects. Expected representative result: **2 CAPTIONS**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](archive-caption-notes/index.html) · [Complete guide](archive-caption-notes/README.md) · [Example](archive-caption-notes/examples/index.html) · [API](archive-caption-notes/API.md)

`npm install @brajesh31-dev/yume-archive-caption-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Exhibit Emblem Conflict

<img src="exhibit-emblem-conflict/assets/exhibit-emblem-conflict.webp" width="225" alt="Original Exhibit Emblem Conflict walnut paper anthology scene">

Compare two exhibit paper emblem choices and mark duplicate conflict. Two independently selected motifs must be distinct; equality reports conflict without changing values. Choose first Moon and second Bird, ready Moon/Bird. Select second Moon, duplicate. Expected representative result: **Moon / Bird**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](exhibit-emblem-conflict/index.html) · [Complete guide](exhibit-emblem-conflict/README.md) · [Example](exhibit-emblem-conflict/examples/index.html) · [API](exhibit-emblem-conflict/API.md)

`npm install @brajesh31-dev/yume-exhibit-emblem-conflict@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Print / layout

#### Catalog Card Grid

<img src="catalog-card-grid/assets/catalog-card-grid.webp" width="225" alt="Original Catalog Card Grid walnut paper anthology scene">

Arrange fictional catalog card proof in rectangular grid. Integer row and column dimensions, product determines card count and row-major labels. Choose four columns and three rows, twelve cards. Both one yields one. Expected representative result: **12 CARDS**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](catalog-card-grid/index.html) · [Complete guide](catalog-card-grid/README.md) · [Example](catalog-card-grid/examples/index.html) · [API](catalog-card-grid/API.md)

`npm install @brajesh31-dev/yume-catalog-card-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Print / ornament

#### Spine Ink Sample

<img src="spine-ink-sample/assets/spine-ink-sample.webp" width="225" alt="Original Spine Ink Sample walnut paper anthology scene">

Interpolate three-channel digital spine color between two fixed swatches. Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction. At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact. Expected representative result: **RGB 75, 72, 82**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](spine-ink-sample/index.html) · [Complete guide](spine-ink-sample/README.md) · [Example](spine-ink-sample/examples/index.html) · [API](spine-ink-sample/API.md)

`npm install @brajesh31-dev/yume-spine-ink-sample@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Puzzle / ornament

#### Chapter Caption Sequence

<img src="chapter-caption-sequence/assets/chapter-caption-sequence.webp" width="225" alt="Original Chapter Caption Sequence walnut paper anthology scene">

Reorder three original paper-work captions and check sample sequence. Three fixed original short craft captions form a permutation. Adjacent upward swap and exact goal comparison; reset preserves fixed labels. Move Choose paper up; check correct. Reset and check yields try again. Expected representative result: **CORRECT**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](chapter-caption-sequence/index.html) · [Complete guide](chapter-caption-sequence/README.md) · [Example](chapter-caption-sequence/examples/index.html) · [API](chapter-caption-sequence/API.md)

`npm install @brajesh31-dev/yume-chapter-caption-sequence@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Emblem Motif Pairs

<img src="emblem-motif-pairs/assets/emblem-motif-pairs.webp" width="225" alt="Original Emblem Motif Pairs walnut paper anthology scene">

Match three pairs of abstract paper motif cards. Fixed six motif cards; first and second reveal, mismatch clears when next action, matched set persists, reset restores all. Open Card1 and Card4 to match Leaf; one pair. Reset zero. Expected representative result: **1/3 PAIRS**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](emblem-motif-pairs/index.html) · [Complete guide](emblem-motif-pairs/README.md) · [Example](emblem-motif-pairs/examples/index.html) · [API](emblem-motif-pairs/API.md)

`npm install @brajesh31-dev/yume-emblem-motif-pairs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Archive / arithmetic

#### Repair Paper Stock

<img src="repair-paper-stock/assets/repair-paper-stock.webp" width="225" alt="Original Repair Paper Stock walnut paper anthology scene">

Compare fictional sheet storage count and spare capacity. Subtract sample count from capacity, distinguish spare and over; state never silently clamps. Not actual repair instructions. Set slots18 sheets10, eight spare. Sheets25, seven over. Expected representative result: **8 spare slots**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](repair-paper-stock/index.html) · [Complete guide](repair-paper-stock/README.md) · [Example](repair-paper-stock/examples/index.html) · [API](repair-paper-stock/API.md)

`npm install @brajesh31-dev/yume-repair-paper-stock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Folio Digit Total

<img src="folio-digit-total/assets/folio-digit-total.webp" width="225" alt="Original Folio Digit Total walnut paper anthology scene">

Compute a toy sum of four decorative sample digits. Validate exactly four ASCII digits then add values; leading zero retained input. No credential, ISBN or authenticity check. Enter 8021: eleven toy points. Three digits gives invalid sample. Expected representative result: **11 toy points**. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Standalone](folio-digit-total/index.html) · [Complete guide](folio-digit-total/README.md) · [Example](folio-digit-total/examples/index.html) · [API](folio-digit-total/API.md)

`npm install @brajesh31-dev/yume-folio-digit-total@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

## Architecture and verification

Each component folder retains the original standalone HTML, stylesheet, script and illustration bytes. The script uses a local closure and the companion DOM, so the component itself is not a global framework API. The machine-readable catalog lists entrypoints, assets, packages, scenarios and tests. The new independent contracts capture source-declared control attributes and output selectors. New example fixtures specify concrete actions and exact expected text. The six original functional browser tests and original component runtime remain byte-identical; only approved gallery data assertions were adjusted.

For integration, retain relative paths and use a separate iframe:

```html
<iframe src="shelf-index/index.html" title="Shelf Index demonstration"></iframe>
```

The gallery adjusts its actual preview height. An embedded instance is independent of other component documents. Do not inject multiple standalone scripts into one host DOM, because the IDs in each panel are intentionally local.

Verification commands are designed for the locked development runtime:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
node tools/verify-premium-contracts.cjs
node tools/verify-doc-links.cjs
node tools/verify-security.cjs
node tools/verify-new-models.cjs
node tools/verify-fixture-inputs.cjs
node tools/verify-directory-snapshot.cjs
```

The existing browser suite tests the original six and gallery at 930, 390 and 320 CSS pixels. The earlier edition corrected three gallery chapter-card count expectations from six to 25 under explicit approval, preserving original functional, accessibility and security checks. Pages verification includes the original six and gallery tests, 19 additional native interaction tests, all 25 example fixtures, source archives and assembled artifact checks. The read-only maintenance audit of the 49a8bbe baseline confirmed all 25 standalone contracts, 26 distinct illustrated assets, 274 Markdown documents and 1,106 local links/anchors, 26 private zero-runtime-dependency manifests and the frozen directory contract. Those exact baseline checks are not a new deployed or code-only distribution result. Current browser, archive, advisory, deployment and distribution evidence must be recorded separately. The independent example suite checks actual iframes at three widths including reduced motion; if the locked browser cannot install or start, record this as a blocker rather than infer browser correctness from static tests.

## Accessibility and design

Use native labels and visible focus rings. Textual status, counts, validation and disabled states must agree with the model; an illustration or color alone is not sufficient. At narrow widths inspect actual scroll width and image decode, including reduced-motion preference. Dynamic row or grid redraw can replace focused nodes; review those cases independently. The per-panel accessibility guides describe actual native controls, not a universal conformance claim. Native button names, numeric summaries and disabled states provide reviewable cues. Review actual native keyboard settings, text and disabled states separately; no full accessibility certification is asserted.

## Security and release boundaries

All production components are dependency-free and local. They do not send data externally, make payments, open real locks, create real reading records or perform actual event booking. Some provide explicit offline JSON or decorative SVG downloads. Never enter private data. Preserve the software-only license and code-only archive boundary.

The development-only browser runtime is integrity-locked; current advisory checks and actual browser QA are separate evidence. The existing Pages workflow gates publication on both original and additional responsive suites. The original six component tests are preserved; the earlier edition corrected independently verified inventory expectations in the original gallery under explicit approval. Retain automated security alerts, legitimate security update proposals and private vulnerability reporting wherever available. A maintained main history is not a reason to weaken protections. A current advisory check complements, not replaces, actual remediation. The documentation/source-contract audit alone does not establish a clean current advisory result.

The Pages workflow retains browser and clean illustrated-source archive gates, followed by assembled artifact interaction checks. The independent source-check workflow is read-only. A current successful exact CI run and observed public routes are required for any current deployment claim; the frozen collection directory history below remains unchanged. GitHub Releases and GitHub Packages are separate operations requiring reviewed code-only allowlists, integrity and clean installation gates, eligible original software and actual authorized publication. The intended registry is GitHub Packages only; public npm submission is excluded. No release or registry availability is implied by local source checks, and GitHub-generated source archives may include existing illustrated material. Only explicitly verified code-only artifacts can be described as excluding it. Visibility, access and billing are separate account-level facts. No real library affiliation or real reading records are involved.

## Developer documentation

- [Design handbook](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Theme customization](docs/THEME.md)
- [Architecture](docs/ARCHITECTURE.md) · [Examples](docs/EXAMPLES.md) · [Archive tutorial](docs/TUTORIAL_ARCHIVE.md) · [Geometry models](docs/TUTORIAL_GEOMETRY.md)
- [Install and packages](docs/INSTALLATION.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security](SECURITY.md) · [Dependency policy](docs/DEPENDENCIES.md)
- [Release](docs/RELEASE.md) · [Maintenance](docs/MAINTAINERS.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md)


## Original code-only package previews

The [code-only distribution guide](docs/DISTRIBUTION.md) records all 25 exact individual install coordinates, umbrella entry points, retained selector contracts, package verification and explicit npm deferral. The original illustrated gallery and frozen historical directory are separate; no art is bundled, and public availability is claimed only after verification.


### Verified original-code v0.1.0 distribution

All 26 public GitHub Packages and 26 named preview releases (25 controls and umbrella) were verified with matching SHA-256 and sizes for all 78 release attachments. See the [exact archive inventory](docs/STAGING-INVENTORY.md) for the 78 offline-tested archives across three scopes, including 52 prepared public npm archives not submitted. The gallery and original source are retained; packages contain original code only.

## Collection directory

[Open the illustrated collection index](https://brajesh31-dev.github.io/yume-library-ui/#collection-title). The collection snapshot as of 13:05:29 UTC on 25 December 2026 records 41 independently verified public galleries and 1,157 working controls: 10 original manga libraries (265 controls) and 31 trending-anime fan libraries (892 controls). The previously approved snapshot contained 40 galleries and 1,035 controls; Yume’s edition added 19 (40 / 1,054), then Polar Opposites added four verified controls (40 / 1,058), and Witch Letter Atelier added one verified gallery with 36 controls (41 / 1,094). That previous directory was successfully deployed by [Pages run 51758604197](https://github.com/brajesh31-dev/yume-library-ui/actions/runs/51758604197). Frieren subsequently increased from 25 to 27 (+2; [verified Pages run 51770340060](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51770340060)), and Witch Letter Atelier increased from 36 to 69 (+33; [verified Pages run 51771381423](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51771381423)), producing the dated 41 / 1,129 snapshot at 10:40:14 UTC, successfully deployed by [Pages run 51772389237](https://github.com/brajesh31-dev/yume-library-ui/actions/runs/51772389237). Witch Letter Atelier subsequently increased from 69 to 97 (+28; [verified Pages preview run 51788504811](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811)); its public preview has 97 working controls, with production release and final security/package gates pending. This gives the dated 41 / 1,157 directory; prepared or unpublished controls, including source-only Second Chance Guild Hall and the separate Rumble Press collection, remain excluded. The refreshed directory is only published after its own verification and deployment gates pass. Each entry has a text design reference, its public live gallery, its source repository, and the actual component count.

Filter the original/trending wave or search by title, repository slug, or visual theme; the count of matching libraries and their total controls updates immediately. Clear collection filters restores all entries. The full link directory remains readable without scripting. The six original Yume controls retain their independent search and live preview alongside nineteen added distinct paper models. This directory does not claim unfinished upgrades or package/release availability for the linked repositories.

All fan projects are unofficial; the separate repositories retain their own rights notices. No official art is added; the nineteen original illustrations accompany only Yume’s new local controls.
