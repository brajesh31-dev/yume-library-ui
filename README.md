# Yume Library UI

Six original manga library UI chapters with actual local reading interactions.

[Live interactive library](https://brajesh31-dev.github.io/yume-library-ui/)

| Chapter | Folder | Actual local function |
| --- | --- | --- |
| Shelf Index | shelf-index | Fictional title/author search, genre, sort and favorites |
| Ribbon Mark | page-marker | Bounded reading progress, save/restore and JSON |
| Loan Slip | loan-desk | Fictional loan dates, return, undo and JSON |
| Reading Lamp | reading-desk | Actual type and paper settings, CSS export |
| Bookplate Press | bookplate | Personalized decorative vector bookplate SVG |
| Margin Notes | reading-notes | Editable searchable personal reflections, undo and text export |

Each standalone has independent HTML, CSS, JavaScript, an original WebP, README, MIT license and package manifest. The seventh original artwork is the library cover. All titles and loans are fictional; the reading passage is original. Data stays in browser memory. No uploads or real reservations.

Serve the root with a local static server. Use `npm pack .` or `npm pack ./shelf-index` for local archives. The GitHub Pages workflow gates deployment on browser and clean offline installation tests. No package registry publication.

The live anthology also links to the nine companion collections, making all ten available from the final library.
