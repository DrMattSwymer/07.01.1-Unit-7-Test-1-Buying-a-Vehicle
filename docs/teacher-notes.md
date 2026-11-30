BUYING A VEHICLE — CANVAS PACKAGE (REVISION 4)

INSTALL / UPDATE
Upload or unzip the entire package into your Canvas Files project folder. Preserve the images and vendor subfolders. Embed index.html using your established Canvas method. When updating, replace index.html, app.js, style.css, pdf.js, and config.js, and add the vendor folder. Keep your own numbered vehicle images if you have already replaced the supplied placeholders. All libraries are bundled; no CDN, server, API key, or build step is needed.

TEACHER SETTINGS / IMAGES
Replace images/vehicle-01.webp through vehicle-12.webp with your classroom vehicle pictures, retaining filenames. Gallery labels and approved bank links/domains are in config.js. Supplied images are numbered placeholders. Public bank rates may change; students use a published rate (or the average of a displayed range) without applying or prequalifying.

ACTIVITY
Designed for roughly 100 minutes; student pages contain no time limits. Students can move freely. Math feedback appears only after Check answer. Correct calculations and completed written fields turn green. Final PDF download requires all required responses, both vehicle images, and correct checked numerical/conceptual answers. Written explanations need teacher review; no grade is generated.

SAVINGS MODEL
Random monthly take-home income: $2,500–$4,150 in $50 increments. Save 10% for 24 months. First vehicle budget: $6,000–$9,960. Two-year depreciation is randomized from 10%–25% and retained across reloads and backups. Year 4 combines resale value, unspent first-purchase cash, and 24 new contributions. Years 6 and 8 assume the previous entire budget was spent on a replacement vehicle. The timeline starts when saving begins. Correct whole-dollar, cent-rounded, and full-precision answers are accepted, including valid prior decimal answers carried forward.

LOAN COMPARISONS / EQUITY
Five offers show original APR/60 months, APR +3 points, APR -3 points, 84 months, and 36 months. Comparison figures remain visible while scrolling. Students then consider selling their chosen new car after 24 payments. The app calculates remaining balances for 60- and 84-month loans using the same car price, APR, and depreciation. Students subtract balance from vehicle value and identify surplus, shortfall, or break-even. A separate $30,000 / 9% / 84-month scenario with $19,500 resale value introduces upside-down debt for everyone. A repetitive interest-difference question and written explanation were replaced to limit additional work.

SAVING / RECOVERY
Automatic text saving is debounced by 400 ms. Saves flush on navigation, backup/PDF downloads, page hide, and tab hide. Pictures are stored separately and rewritten only when pictures change. Picture writes occur before the metadata update, with old pictures retained if the metadata save fails. Portable backups always include pictures.

State version 2 supports migration from version-1 saves and backups. The storage key remains stable so old work can be found. If a saved state is unreadable or unsupported, original data is preserved and automatic overwriting is suspended. A visible recovery panel offers original-data download and backup import. Starting new work or importing a backup preserves the unreadable original in a separate recovery entry first. If preservation cannot be written, overwriting stays blocked. A storage failure leaves previously saved metadata untouched and prompts backup download.

Browser storage can be blocked or cleared; backups remain recommended before switching devices. One active attempt is retained per browser/origin; use individual backups on shared devices. Random values are per fresh attempt, so two students may receive the same value by chance.

PDF
The local pdf-lib library generates selectable and searchable standard-font text, with embedded vehicle images. Correct decimal answers are included with up to two decimal places. A standard-font character limitation is handled by writing the Unicode code for unsupported characters rather than failing the entire download. This is a text PDF, not a tagged accessibility document. The vendor folder includes the library license.

VALIDATION / LIMITATIONS
Direct checks passed for strict number parsing, rounded/decimal answers, all section renders, positive and negative equity, amortization balances against an independent month-by-month calculation, all conceptual checks, focus restoration, legacy migration, unreadable-state preservation, metadata-write failure, separate image storage, and completion gating. A sample PDF was generated, text extraction verified, and rendered pages visually inspected. Full browser/Canvas testing remains unavailable in the build environment; preview your actual embed, including picture input, persistent figures, and downloads, before assigning.

The app validates source domains and input format, not live listing truth, geographic distance, advertised APR, or ownership of a VIN. All client-side answer checks are classroom workflow rather than tamper-proof security. The app itself sends no student work to a server; research links open the corresponding external websites.
