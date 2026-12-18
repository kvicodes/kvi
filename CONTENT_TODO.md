# Content to fill in

The site never shows a number, price, client or result it cannot back up.
Everything below is built and tested but **stays hidden until you fill it in**.
Each section appears on its own once its file has a real entry; nothing else
needs changing. After editing, rebuild and run the checks (see DEPLOYMENT.md).

Most useful first: rice prices, then product pricing and FAQs, then the email.

## 1. Rice prices: `src/data/rice.js`

Both packs have `price: null`. While a price is null, no price is shown and
search engines get the pre-order without a price. To publish a price, set it in
rupees for that pack, e.g. `{ id: '1kg', label: '1 kg', price: 180 }`. Add the
Hindi label in `src/i18n/hi/text/rice.js` (`packs`) if you add a pack.

## 2. Product pricing and FAQs: `src/data/products/<product>.js`

Each product file has two `TODO(content)` lines:

- `pricingNote`: one line, e.g. `'Starting from ₹… a month'` or `'Free 30-day trial'`.
- `faq`: a list of `{ q: '…', a: '…' }`. The questions customers actually ask
  on WhatsApp are the best source.

Files: farmgrid, dinegrid, billgrid, campusgrid, bhattagrid, contractoros,
buildgrid (AthletixGrid has no page until it is public). Add the Hindi version under that product in
`src/i18n/hi/text/products.js`; without it the Hindi page shows the English.

## 3. Product screens: CampusGrid, FarmGrid, ContractorOS

These three pages show a "screens coming" frame instead of screenshots. Add real
screens from a demo account (no real customer data) the way DineGrid and
BhattaGrid have them (`screens:` in the product file, images under
`public/products/<product>/`).

## 4. Email: `src/data/company.js`

`email` is the only place the address is set; the contact page, footer, form
and structured data all read it. Change it to the domain address (for example
`hello@kvinnovations.in`) once that mailbox receives mail.

## 5. Home numbers strip: `src/data/numbers.js`

Empty, so hidden. Add only numbers you can show the record for, each with its
source (examples are in the file). One entry is enough to show the strip.

## 6. Case studies: `src/data/work/`

`/work` and `/work/<slug>` appear with the first published case study.
`_example.js` shows the shape and is a draft, so it never appears on the live
site. Copy it, fill in a real project with the customer's permission, set
`draft: false`, and add it to `work/index.js`.

## 7. KVI Infra projects: `src/data/infraProjects.js`

Empty, so the section on /infra is hidden. Only completed or contracted work you
can document, with your own photos under `public/infra/<id>/`.

## 8. Farm diaries: `src/data/diary/index.js`

One list per farm (Madurna, Dhangarha, Kamta, Betari). A farm's diary page and
the link from its card appear with its first entry: date, a short note, and
your own photos under `public/diary/<farm>/`.

## 9. Hindi review: `HINDI_REVIEW.md`

Every Hindi line beside its English, for a native speaker to check. The top of
the file lists the choices to confirm: farm names in English letters, the rice
name as मोकरी गोविंदभोग चावल, and the words for statuses and kiln stages.
Corrections go in `src/i18n/hi/text/`; then regenerate the review with the
command at the top of `scripts/i18n/review.mjs`.

New content in items 1, 2, 5–8 has no Hindi until it is added to
`src/i18n/hi/text/`; Hindi pages show the English for it meanwhile.
