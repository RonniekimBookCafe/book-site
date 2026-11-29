## 2026-11-29 · BOOK-008 v1.28.5 — localized mockups

- Actual source baseline: `book-site-main_book-008_v1.28.3.zip`. Requested v1.28.4 was not available; any separate v1.28.4 changes are not included.
- Source: `quad-01_mockup.zip`, images 9, 22, 29, 34, 37, 42. Same scene selection and placement on Korean and English pages.
- 11 master WebP assets and two responsive derivatives per master (800 / 1600 / 2000 px), with lazy loading, locale-specific alt and captions, and links to the full-size asset.
- 9: shared dual-edition mockup; supplied English cover applied. 22: localized print/phone cover. 29: English cover and exact PDF pages 107–108. 34: English cover and illustrative spine using confirmed metadata, not an official print-spine source. 37: English PDF pages 96–97, composited on the open book; original hands/background retained. 42: localized cover in desk scene.
- Page mappings: `index.html` 22/42, `buy.html` 9/34, `sample.html` 29/37. Existing formal covers, technical illustrations, retailer links and prices, QR routes and downloads retained.
- English interiors are actual rendered grayscale PDF pages from `QUAD_01_work_en_black_v9.0.6.19.pdf`, rather than AI-generated text. Mockups are promotional illustrations, not proof of physical printing.

## 2026-11-29 · BOOK-008 v1.28.3

- English edition title, subtitle, cover, metadata, table of contents and edition status aligned with `QUAD_01_work_en_black_v9.0.6.19.pdf` (344 pages).
- Approved English cover cropped to existing 420 × 622 and 1000 × 1480 assets; social previews updated.
- Both purchase pages show six user-provided direct retailer URLs and list prices, grouped by language and format. Unconfirmed search-only links removed.
- `quad-01_mockup.zip` was not available; no mockup assets added or translated. Existing paired Korean/English graphics and robot downloads retained.
- No change to QR routes, exercise ZIP contents, or other book titles.


## 2026-11-23 · BOOK-008 v1.28.1 robot-model correction

- Source baseline: `book-site-main_book-008_v1.28.zip` (all prior site features retained).
- Source robot archive: new upload `Robots_v3.5.5(2).zip`, SHA-256 `59efdf1e1428aa50b6f1249759d9923ffad25c28ba4a887f3c67b4dc4d18606a`.
- Published unchanged original archive at `ko/books/book-008/downloads/Robots_v3.5.5.zip`.
- Seven additional per-model ZIPs under `ko/books/book-008/downloads/robots/` keep each model's `.robo`, `.robometa`, and `.png` files together.
- Korean and English download pages, FAQ, course, store page, and book-008 model cards updated. Global resources data now lists the robot ZIP as available. Manifest and SHA256SUMS updated.
- The website does not claim Steam Workshop links, nor does static archive validation imply that models were run in RoboCo.

# book-site
Official book hub for published books, sample chapters, table of contents, FAQs, and purchase links.

## Site structure

Static HTML served by GitHub Pages (no build step, no framework).

```
index.html                         Home (book grid rendered from assets/js/books-data.js)
{ko|en}/books/book-NNN/            Book pages: index · toc · sample · faq · buy
{ko|en}/books/book-NNN/learn/      Video & web extras (RoboCo series only, opened in a new tab)
{ko|en}/books/book-NNN/v/{VIDEO-ID}/  Permanent QR address for each official video (inside the book folder)
{ko|en}/books/book-NNN/course.html   Book sets by goal + class schedules (elementary → adult)
assets/js/media/book-NNN.js       Videos, playlist, and sample pages per book (edit this to add media)
assets/js/book-media.js           Renders media data into the pages
{ko|en}/books/book-NNN/downloads/ Digital Package page; files live once under ko/ (robots/, start file + library,
                                   ZIPs, record-sheets/, manifest.json, SHA256SUMS.txt); en/ holds its own record sheets
assets/css/series-roboco.css       Styles used only by RoboCo series pages
assets/images/books/book-NNN/      Covers, OG images, figures/
assets/images/books/book-005/web/  Web-only explanatory images C01-WEB-01…17 (ko/en WebP)
sitemaps/books/book-NNN.xml        Per-book sitemap, listed in sitemap.xml
```

## Physical AI with RoboCo — fixed Book IDs

| Series code | Site Book ID | Video ID prefix | Status |
|---|---|---|---|
| CORE-01 | book-005 | C01 | Published (ko + en pages) |
| CORE-02 | book-006 | C02 | Upcoming — Korean pages, approved cover |
| CORE-03 | book-007 | C03 | Upcoming — Korean pages, approved cover |
| QUAD-01 | book-008 | Q01 | Published (ko + en pages) |
| QUAD-02 | book-009 | Q02 | Upcoming — Korean pages, approved cover |
| QUAD-03 | book-010 | Q03 | Upcoming — Korean pages, approved cover |

All six RoboCo books use their approved covers (v1.17). Cover/OG and CSS URLs carry `?v=1.18`; bump the query when an
image is replaced under the same file name so browsers and social previews refresh. The CORE-03 accent `#7DC242` is provisional.

Later Physical AI series (robot hand, face robot, robot arm, drone, hexapod, biped …) continue from book-011.
In `books-data.js`, RoboCo books carry `series: "roboco"`, `seriesCode`, `category: "robotics"`, and,
before publication, `status: "upcoming"`, an empty `publishedAt`, and a `badge` label per language.

## Adding videos and sample pages (no HTML edits)

Edit `assets/js/media/book-NNN.js`:

- **Publish a video** — paste the 11-character YouTube ID into `"youtube"` for that video ID.
  Every placeholder with that ID (web companion, `/v/{ID}/` QR page) becomes an embedded player with a YouTube link.
- **Playlist** — paste the playlist URL into `"playlist"`; a "YouTube 재생목록" button appears.
- **New video** — append an object to `"extraVideos"`; it appears under "새로 추가된 영상".
- **Sample page** — save `sample-ko-NN.webp` in `assets/images/books/book-NNN/` and append it to `"samples"`;
  the sample page shows a "지면 미리보기" gallery.

## Turning an upcoming book into a published one

1. Replace the placeholder cover/OG images.
2. In `books-data.js`: set `publishedAt`, remove `status`, change `badge` to "신간", set `button`.
3. Replace the pending cards in `buy.html` with store links; change badges on index/faq/learn pages.
4. Add Digital Package files under `ko/books/book-NNN/downloads/` (see book-005) and regenerate `manifest.json`.
5. Update the CORE-01 and other books' series tables and `course.html` statuses (generated from one list).

CORE-01 store links currently open a **title search** at each store; swap them for product URLs when available.

## Web companion policy (v1.2)

The `learn/` page is **not** a copy of the book. It carries only what the book cannot or should not hold:
run videos, side-by-side comparison videos, failure scenes, install recordings, web-only challenges,
practice-file downloads, versions, and errata. Each item says *what to watch* and links to the chapter
that explains *why* and *how*. Do not post the book's tables, code listings, Port maps, parameter tables,
troubleshooting tables, or manuscript figures on the web (the sample page keeps one figure, C01-S01).

Web-only video IDs (no QR in the book):

| ID | Content | Book chapter | YouTube |
|---|---|---|---|
| C01-W01 | Eight motions, one key at a time | CH10 | `Rox7nBVuzTo` |
| C01-W02 | Slope climb: low vs. high power | CH17 | — |
| C01-W03 | Stopping distance: short vs. long braking time | CH19 | — |
| C01-W04 | Steering change: together vs. staggered | CH18 | — |
| C01-W05 | Failure: wheels spin on a slope | CH17 | — |
| C01-W06 | Failure: key pressed, no response | CH12, CH24 | — |
| C01-W07 | Failure: mission overshoots the target | CH23, CH25 | — |
| C01-W08 | Install & first-run screen recording | Getting Started | `UJiqc7WV-II` |

Book QR video IDs keep the `C01-CC-NN` form (same ID as the figure they extend) and get a page at `/{lang}/books/book-NNN/v/{ID}/`.

| Book QR ID | Video | Book location | YouTube |
|---|---|---|---|
| C01-06-00 | Robot structure & exploded view | CH06, next to figure C01-06-00 | `9eBLvXMD51U` |
| C01-07-00 | Microcontroller Port connections | CH07 (7.2), next to figure C01-07-00 | `TCCaK7J9d48` |
| C01-25-00 | Guide robot final mission | CH25 (25.1), next to figure C01-25-00 | `CD96tZ2EnUM` |

When a video goes public: set its ID in `assets/js/media/book-005.js` (live immediately). If you regenerate the
site, also set it in `series_data.YOUTUBE` so the player is rendered statically and the `noindex` tag is dropped.

## v1.28 release — QUAD-01 official print alignment (2026-11-23)

- Print source: `QUAD_01_work_b5_v9.0.6.pdf`, 308 PDF pages, imprint date 2026-11-21. Official Korean book name is `피지컬 AI로 배우는 4족 로봇 구조와 보행 제어`.
- Original B5-format approved front cover replaces all six book-008 cover and OG assets (ko/en), preserving artwork and aspect ratio within the existing other-book image dimensions (420×622, 1000×1480, 1200×630) with white padding rather than cropping the B5 cover.
- Book-008 reference code downloads upgraded to exact supplied `v3.5.5` Korean/English ZIPs; each contains 55 Python files in total, eight start files, 47 Q01_Lib files, README.md and RIGHTS_AND_USAGE.md. Source hashes, sizes, and manifest regenerated; game-runtime compatibility remains untested.
- Contents and web copy updated to the finalized **Appendices A–G** (model reference, six-volume roadmap, QUAD-01 12 sessions, CORE-01 8, combined 20, six-book 36, instructor records). The old A–F reference-material appendix summary was incorrect.
- Added 16 uniquely supplied chapter video URLs (plus seven existing full-run video URLs), with standalone permanent `/v/Q01-XX-YY/` pages in both languages and 16 new sitemap entries per language. Two other chapter video links Q01-17-06 and Q01-18-06 have no URLs and are marked pending; Q01-25-00 full-run remains pending. Do not invent links.
- v1.28.1 correction: the newly supplied `Robots_v3.5.5.zip` contains **seven QUAD-01 robot models** (`WALK`, `ACTION`, `LEG1`, `LEG2`, `LEG3`, `ROLL_PITCH_YAW`, `BALANCE`; 21 files) and is published for direct download with seven model-specific ZIPs. The earlier v1.28 archive had CORE-series models and is superseded by the newly uploaded QUAD-01 archive. No Steam Workshop URLs were supplied or invented.
- Old web infographics Q01-WEB-03 and Q01-WEB-04 are retired from display where their embedded copy conflicts with the final appendix/version facts; original files remain in assets for history.
- All unrelated book HTML and images are preserved except cross-links to the book-008 cover/title and the optional generic video renderer watch link.

## Changelog

- **v1.27 (2026-11-09)** — home: featured band and timing.
  - Featured carousel holds each slide 1.8 s (`HOLD_MS = 1800` in `assets/js/home.js`); the slide itself still takes 1 s.
  - The featured area is now a full-width white band (`.feature` background `--surface`) closed by a 1px `--line`
    hairline; the sections below stay on the paper colour, so the two areas no longer run together.
    `.feature + .sec` gets 64px (mobile 44px) top padding.
  - Home section titles (`.home .sec .sec-head h2`) get a short 28×3px brand rule above them to mark each section start.
  - Cache keys → `?v=1.27` (index.html and the books/자료실/contact/privacy pages).

- **v1.26 (2026-11-09)** — 1:1 문의 연결.
  - `assets/js/contact-config.js`: `endpoint` set to the deployed Apps Script web app
    (`https://script.google.com/macros/s/AKfycbyVShOHhHvQ9I37oofl1Dn6VW-1pxVgyyBz_lCEX1JNpR20H5ZX1wR9mMlMPklnFMQT/exec`).
    The "준비 중" notice is gone and the send button is on.
  - Cache keys: contact/books/자료실/privacy pages and `index.html` → `?v=1.26`.

- **v1.25 (2026-11-09)** — 1:1 문의 (Contact) with Google Apps Script mail delivery.
  - Top menu `홈 · 책 · 자료실 · 1:1 문의` (EN: Contact) on the home, book list, 자료실, contact, and privacy pages;
    footer links to 1:1 문의 and 개인정보 처리방침.
  - New `/ko/contact/`, `/en/contact/`: "check first" cards (FAQ, 자료실, blog), form with topic, book (prefilled by
    `?book=book-NNN`, topic by `?type=`), name, reply email, subject, practice setup (version, chapter, OS, log — shown
    for "실습 파일·코드 오류"), message (3,000 chars), consent notice, hidden honeypot field. `assets/js/contact.js`.
  - Delivery: the form POSTs JSON (text/plain, no CORS preflight) to a Google Apps Script web app that e-mails
    ronniekim486@gmail.com from the author's Gmail with Reply-To set to the reader. Server checks: required fields,
    3-second minimum, honeypot, 60 s per-email cooldown, 20 per 10 min, daily mail quota. Script and setup guide are
    shipped separately (`RonnieKimBooks_1on1_AppsScript_v1.25.zip`), not in the site.
  - `assets/js/contact-config.js`: put the web app `/exec` URL in `endpoint` (and bump `?v=` on the two contact pages).
    While it is empty the page shows "준비 중" and the send button is off.
  - New `/ko/privacy/`, `/en/privacy/` (privacy policy: items, purpose, 1-year retention, storage in the author's Google
    account, rights, browser storage and outside services). Author e-mail shown as HTML entities.
  - Every book page sidebar (books 001–010, ko/en) gets "이 책에 대해 문의하기 / Ask about this book" → contact with the
    book preselected. Stylesheets cache 1.25. Sitemap: contact and privacy pages.

- **v1.24 (2026-11-09)** — Featured slides: each slide now holds 1.5 s before the 1 s right-to-left slide
  (`HOLD_MS = 1500` in `assets/js/home.js`). Cache version 1.24 on the home, book list, and 자료실 pages.

- **v1.23 (2026-11-09)** — Featured slides run on their own; formats on every book in the list.
  - ① Featured new releases: right-to-left slide like a marquee — each slide holds 1 s, then slides for 1 s
    (1/2 → 2/2 → 1/2 …). Play/pause button removed. It no longer starts paused when the OS "reduce motion"
    setting is on (that was why it looked stopped). It only waits while the pointer is over it or a link inside it has
    keyboard focus, so its buttons can be clicked; clicking an arrow with the mouse does not stop it.
    Timing: `HOLD_MS` in `assets/js/home.js`, slide duration in `.feature-track` (`assets/css/hub.css`).
  - Book list (책): 종이책 / 전자책 pills now on every book, including the four upcoming RoboCo books (planned POD print
    + eBook, shown next to "출간 예정").

- **v1.22 (2026-11-09)** — Home carousel and book formats.
  - ① Featured new releases now slide left on their own: each slide stays 6 s, then moves in 0.7 s
    (1/2 → 2/2 → 1/2 …; a clone of slide 1 keeps the last step moving left). Arrows still work in both directions.
    It pauses while the pointer is over it, while it has keyboard focus, and while the tab is hidden; a pause/play
    button sits next to the arrows (WCAG 2.2.2). With "reduce motion" turned on it starts paused and switches without
    animation. Hidden slides are `inert`. Slide titles are `h2`; the page keeps one hidden `h1`.
  - Format pills under covers — 종이책 / 전자책 (EN: Print / eBook) — on the home "new releases" row and on the book list
    (grid and list views). Data: `formats` in `books-data.js`, taken from each book's buy page:
    book-001, 004, 005, 008 print + eBook; book-002, 003 print. Upcoming books show none. Not shown in the dark series band.
  - Colours: 종이책 `#1F5A4A` on `#E6F2EC` (6.98 : 1), 전자책 `#6B4E1F` on `#F6EEDC` (6.65 : 1).

- **v1.21 (2026-11-09)** — Publisher-style redesign, phase 1 ("Paper & Ink").
  - Colour system: warm paper background `#F7F5F0`, ink text `#1B1A17` / `#57534E`, one brand colour Ink Blue `#1F3A8A`
    for links and main buttons, lines `#E5E0D6`. One dark area per page (`#15171C`). Series colours stay inside the
    home series band and each book's own pages. Tokens at the top of `assets/css/style.css`; legacy variable names are
    mapped onto them, and the cool greys in the other stylesheets were warmed. Font: Pretendard (CDN) with system fallbacks.
  - Top menu on the home, book list, and 자료실 pages: 홈 · 책 · 자료실 + search + KO/EN. YouTube and blog moved to the footer.
  - Home rebuilt in five sections: ① featured new release (CORE-01 / QUAD-01, manual arrows, no autoplay)
    ② new releases (5 covers) ③ RoboCo series band ④ subjects (bento tiles with counts) ⑤ 자료실 search + files ready now.
    Files: `index.html`, `assets/js/home.js`, `assets/js/site-common.js`, `assets/css/hub.css`
    (removed `home.css`, `home-hub.js`).
  - New book list `/ko/books/`, `/en/books/`: subject tiles with counts, search, series, status, sort, grid/list view,
    24 per page, filters kept in the URL (`?cat=&series=&status=&sort=&view=&q=&page=`), resource badges
    (robot files · source · record sheets · videos) in list view. `assets/js/books-list.js`.
  - Download center renamed **자료실 / Resources** (URLs unchanged), light header, `?q=` search from the home page.
    Book-page sidebar card and banners renamed to match.
  - "← 전체 책 목록 / All Books" links on book pages now open the book list. Stylesheet cache version 1.21 on every page.
  - Sitemap: book list pages added to `sitemaps/pages.xml`.
  - Plan document: `claude/홈페이지_v1.21_출판사형_개편기획_컬러·IA·100권대응.md` (project). Phase 2 (books.json, white book
    headers, series page, wider 자료실 columns) is not in this release.

- **v1.20 (2026-11-09)** — Download Center and a new home layout.
  - New `/ko/downloads/` and `/en/downloads/`: one place for robot files, Korean source, and English source of the six
    RoboCo books (CORE-01·02·03, QUAD-01·02·03) plus the coming robot projects (transforming robot, robot arm, drone,
    hexapod, biped). Search, filters (all / ready now / series / projects), deep links by code (`#QUAD-01`), SHA-256
    table, setup steps, terms. Works on mobile; a no-JavaScript fallback lists the files available now.
  - Ready now: CORE-01 (robot files ZIP, `Book_C01_Robot_release_v1.6.3_kr/en.zip`, record sheets) and QUAD-01
    (`Book_Q01_Robot_release_v3.5.0_kr/en.zip`). QUAD-01 robot files are Steam Workshop models; links still pending.
  - **To add a robot or book**: put the files in the site, append an item to `assets/js/downloads-data.js`
    (instructions at the top of the file), bump `?v=` on that script. The Download Center and the home panel update
    from the same data.
  - Home: top menu (books / downloads / YouTube / blog), hero with three actions, the QUAD-01 spotlight, a download
    panel with direct buttons and the "coming next" list, category tiles with counts above the book list.
    New files `assets/css/hub.css`, `assets/js/home-hub.js`, `assets/js/downloads.js`, `assets/js/downloads-data.js`.
  - Every RoboCo book page sidebar (books 005–010, ko/en) starts with a Download Center card that opens that book's row;
    the CORE-01 and QUAD-01 download pages also carry a banner. Stylesheets cache version 1.20; covers stay at 1.18.
  - Sitemap: downloads pages added to `sitemaps/pages.xml`.

- **v1.19 (2026-11-08)** — QUAD-01 video pages (`/ko|en/books/book-008/v/`) rewritten from the author's YouTube
  upload text (QUAD-01 v2.9, seven videos).
  - Page titles follow the chapter titles, e.g. "Q01-01-00 · QUAD-01 CH01 네 다리 로봇을 첫걸음부터 걷게 하기 (WALK)".
  - Each page: video, 영상 소개 (three paragraphs), 주요 실습 내용 (full key table + notes), calculation/control flow
    where the text has one (LEG2, BALANCE), what to watch, 실습 정보 (book, chapter, related chapters, model, start
    file(s), v3.5.0, video ID, YouTube link and upload title), book/web links, and the Filament Games note.
    English pages carry a translation.
  - Q01-25-00 (final mission): same layout with the mission keys and sequence; video pending, still `noindex`.
  - Related-chapter lists synced to the upload text: WALK CH01·03·04·16·19~25, LEG3 CH07·09·13·14·19·21,
    BALANCE CH17·20·24 (also on the book page cards and the downloads table).
  - The site uses the published title 『피지컬 AI로 배우는 4족 로봇 구조와 보행 제어』; the upload text still says
    "4족 로봇 구조와 보행 제어" and "Roonie Kim Books".

- **v1.18 (2026-11-08)** — Approved covers on every RoboCo book and every page that shows them.
  - Covers for CORE-01, CORE-02, CORE-03, QUAD-02, QUAD-03 (and QUAD-01) re-encoded from the author's approved
    originals (`cover-large-ko`, `cover-thumb-ko`). CORE-02/03 and QUAD-02/03 OG images are built from these covers.
  - Course pages of all six RoboCo books (ko + en) now show each book's cover in the series track cards
    (`.rk-trackcover` in `series-roboco.css`).
  - Cache-busting version raised to `?v=1.18` on every cover/OG image, on `series-roboco.css`/`book.css`/
    `style.css`/`book-008.css` in RoboCo pages, and on the home page's CSS/JS, so deployed changes show at once.
  - Note: a page that still shows "표지 준비 중" or the title "센서 피드백과 로봇 제어" is serving files from v1.16 or
    earlier; deploy this package in full (including `assets/`).

- **v1.17 (2026-11-08)** — Covers, channels, and QUAD-01 as the new release.
  - Approved covers applied to CORE-02, CORE-03, QUAD-02, QUAD-03 (`cover-large-ko`, `cover-thumb-ko`, new `og-ko`
    built from the cover). Every page that showed a placeholder now shows the cover: "표지 준비 중" alt text and
    "가제" badges removed, header subtitles and a 부제 row taken from each cover.
  - Titles synced to the covers site-wide: CORE-02 『피지컬 AI로 배우는 RoboCo 센서와 로봇 제어』, QUAD-03
    『피지컬 AI로 배우는 4족 로봇의 로봇팔과 작업 자동화』, QUAD-01 『피지컬 AI로 배우는 4족 로봇 구조와 보행 제어』
    (also on CORE-01 and the other upcoming books' pages and course plans).
  - QUAD-01 shown as published on every page: series tables, track cards, and book chips (book-005…010, ko/en);
    QUAD-02/03 pages gain a "QUAD 트랙 첫 권 · 신간" card linking to QUAD-01; English CORE-01 pages now link to
    `/en/books/book-008/`.
  - Home: a new-release spotlight for QUAD-01 above "출간 도서" (cover, title, buy / view / video buttons;
    driven by `spotlight` in `books-data.js`). The official YouTube and Naver blog links moved from under the header
    to the footer, above the copyright, as two icon cards (generic icons, no brand logos), ko/en labels.
  - Cache busting: `index.html` loads `style.css`, `home.css`, `books-data.js`, `home.js` with `?v=1.17`, and all
    RoboCo cover/OG image URLs carry `?v=1.17`, so the update shows without a hard refresh.
  - Not changed: C01-WEB-17 (CORE-01 series map image) still draws QUAD-01 as upcoming; redraw from the CORE-01
    figure sources if needed.

- **v1.16 (2026-11-08)** — QUAD-01 (book-008) published, Korean and English pages.
  - Book: 『피지컬 AI로 배우는 4족 로봇 구조와 보행 제어』 / *Learning Quadruped Robot Structure and Gait Control through Physical AI*
    (title matches the approved cover and the v3.5.0 code package). Real cover applied (`cover-large/thumb-ko`, OG);
    English cover/OG compose the same art with English text and a "Korean edition" label.
  - Pages (ko/en): index, toc, sample, course, faq, buy, downloads/, learn/, `v/Q01-01-00`, `Q01-02-00`, `Q01-06-00`,
    `Q01-11-00`, `Q01-14-00`, `Q01-15-00`, `Q01-17-00` (YouTube IDs from the author's list) and `v/Q01-25-00`
    (final-mission address kept, video pending, `noindex`). Book-008 styles live in `assets/css/book-008.css` only.
  - Sidebar on every book-008 page starts with **Home → official YouTube → official Naver blog**; the home page has
    an official-channels bar under the header.
  - Index page: first-run WALK video, "8 exercises" cards (seven Workshop models, author screenshots), outcomes,
    five-layer control chain, and a web-only "beyond the book" section (real quadrupeds, code package map, what the
    book does not cover). Practice-guide content stays in the book, per the v3.5.0 release strategy.
  - Downloads: `Book_Q01_Robot_release_v3.5.0_kr.zip` (ko) and `…_en.zip` (en) as supplied (SHA-256 `f8f09122…` /
    `06954534…`), `manifest.json`, `SHA256SUMS.txt`, Workshop model table (links "coming"), verification status.
  - Web figures Q01-WEB-01…06 (ko/en WebP), drawn with roboco-figure-style `book_style.py` (BOOK=QUAD-01).
    Sample figure: manuscript Q01-00-02 (ko/en).
  - Home: book-008 moved to published (`publishedAt` 2026-11-08, badge 신간/New, English entry). Upcoming books
    006/007/009/010 get English entries pointing to their Korean pages, so the "Coming soon" row shows every cover in
    both languages.
  - Not changed: other books' pages (CORE-01 series tables still list QUAD-01 as upcoming).
  - To do: Workshop links for the seven models, tested RoboCo game build, store product URLs (now title searches).

- **v1.15 (2026-10-14)**
  - CORE-01 (book-005): add permanent QR landing pages for `C01-W02`–`C01-W07` in both Korean and English
 (12 HTML pages).
  - Link to each landing page from the existing videos in Korean/English `learn/index.html` without chang
ing YouTube IDs.
  - Extend `sitemaps/books/book-005.xml` with the 12 new URLs.
  - Print QR images should encode the permalink `/ko/books/book-005/v/<VIDEO_ID>/`, not YouTube directly.
 Verify deployment and mobile scanning before printing.


- **v1.14 (2026-10-10)**
  - Desktop reading width (series-roboco.css, `@media (min-width: 1024px)` only). On wide monitors the book pages
    filled the whole window because a shared rule in style.css resets `.layout` to `max-width: 100%`. Book-005–010
    pages now sit in a centred 1280px frame (240px sidebar + 32px gap + 960px content card). At 1920px the main
    video went from 1534 × 863 to 894 × 503 and fits on one screen; figures render at 864px. Header text uses the
    same 1232px line so the title lines up with the sidebar (`body:has(> .layout)`; /v/ pages keep their 980px column).
  - Mobile and tablet (< 1024px) unchanged. style.css/book.css untouched, so book-001–004 are unaffected.

- **v1.13 (2026-10-10)**
  - Six web-only videos published on YouTube (series_data.YOUTUBE → assets/js/media/book-005.js and the
    learn page ko/en): C01-W02 kfBA4yUwPuk, C01-W03 rbUbGB2ueI8, C01-W04 AW76p-tNCHw, C01-W05 sHlhZDKaORM,
    C01-W06 SAlQcQ_8GWs, C01-W07 OhDsglJrOVw. Their cards now carry the player (built statically, works without JS)
    instead of a "Coming soon" thumbnail. The hero counter shows 11 published videos, and the pending line disappears
    once nothing is pending. Comparison and failure sections get the "On YouTube" badge.
  - C01-W04 label in the media data now matches the YouTube title: "조향 전환 — 앞뒤 동시 vs 시간차".
  - CSS: players inside .rk-vcard fill the card top; the watch link is indented to match the card text.
  - C01-06-00, C01-07-00, C01-25-00 IDs were already the ones supplied; unchanged.

- **v1.12 (2026-10-09)**
  - Book sets by goal, second author draft (series_data.COMBOS → course pages ko/en and book-006–010, image
    C01-WEB-11 ko/en): "Picking and placing with a robot arm" = CORE-03 + QUAD-03 (MANIPULATE → WORK); "The full CORE track" = CORE-01 + CORE-02 + CORE-03 + QUAD-03 (MOVE → SENSE → MANIPULATE →
    WORK); "Walking on four legs" = QUAD-01 + QUAD-02 + QUAD-03 (WALK → DECIDE → WORK); "A quadruped that decides
    for itself" = QUAD-02 + QUAD-03 (DECIDE → WORK). Other rows unchanged. Record-sheet PDFs kept from v1.11.

- **v1.11 (2026-10-09)**
  - Practice code: each language page links only its own edition. Korean pages (book page, web companion,
    practice files) offer only `Book_C01_Robot_release_v1.6.3_kr.zip`; English pages only `…_en.zip`. The
    two-edition comparison text and the other-language button/row were removed. Both ZIPs stay in
    manifest/SHA256SUMS as checksum records.
  - Book sets by goal (series_data.COMBOS → course pages ko/en and book-006–010, image C01-WEB-11 ko/en), from the
    author's draft: "Robots that sense and react" = CORE-02 + CORE-03 + QUAD-02 + QUAD-03; "A quadruped that walks
    and works" = QUAD-03 only.

- **v1.10 (2026-10-09)** — Practice code updated to the final release **1.6.3**.
  - Downloads: `Book_C01_Robot_release_v1.6.3_kr.zip` (ko) and `Book_C01_Robot_release_v1.6.3_en.zip` (en), both
    the author's files as supplied (SHA-256 `8ccad6d5…` / `24b30515…`); the extracted `Book_C01_Robot` folders match
    them. All v1.6.0 ZIPs removed; manifest/SHA256SUMS regenerated (41 entries).
  - `tools/i18n/verify_zips.py` on the two 1.6.3 ZIPs: same 17 entries, 8,952 code tokens identical; 0 Hangul in en.
    Line numbers differ only in `c01lib_drive.py` and `c01lib_experiment.py` (longer English docstrings); the start
    file's line numbers (README: 32/55/79/94/109) match.
  - Content aligned with 1.6.3: no power ratios (all eight keys use `TARGET_RPM`), Max Torque fixed (6290, logged as
    `SETUP Motor (fixed)`), Part 4 experiments = RPM, ACCEL, BRAKE F, BRAKE T over 10 levels (values, not
    multipliers), values kept when key 2 picks the next one, folding the screen with key 1 = Reset All, robot screen
    line 3 `RPM 120`, default mission turn 0.5 s. Updated: book page cards/outcomes, PART 1/4 summaries, course labels,
    comparison/failure video notes (C01-W02, W05), record sheet 1 (parameters, LV /10, motor table with fixed TORQUE),
    figures C01-WEB-01, 02, 03, 09, 10, 15 (ko/en), version strings.
  - Not changed (book text): table-of-contents titles 3.1, 9.1, 9.3, 17.2, 17.3 still mention power ratio / Max
    Torque; the run videos were recorded with 1.6.0.

- **v1.9 (2026-10-09)** — Practice code published as two named editions; nothing else removed.
  - `ko/books/book-005/downloads/Book_C01_Robot_release_v1.6.0_kr.zip`: the confirmed release (Korean comments)
    exactly as supplied, only renamed with `_kr` (SHA-256 `2a8ca7bd…bdf3a4`, unchanged since v1.6). The old
    un-suffixed `Book_C01_Robot_release_v1.6.0.zip` is removed.
  - `en/books/book-005/downloads/Book_C01_Robot_release_v1.6.0_en.zip`: same code, English comments, docstrings
    and README, revised for natural US English (key lists like `W/S/A/D`, module docstrings re-wrapped).
    Every file keeps the Korean edition's line count, so line numbers quoted in the book match both editions.
  - Proof: `tools/i18n/apply.py` (AST, code tokens, token line positions) and `tools/i18n/verify_zips.py`
    (run on the two published ZIPs: same 17 entries, 8,635 code tokens identical in value, line and column,
    0 Hangul in the English ZIP).
  - Web companion "Start file and Educational Library" card now offers both ZIPs on both languages (own language
    first); practice-files pages, manifest/SHA256SUMS and image C01-WEB-15 use the new file names.

- **v1.8 (2026-10-09)** — Fine-tuning of v1.7; nothing removed.
  1. Book sets by goal (all RoboCo course pages, ko/en, and image C01-WEB-11): "robots that sense and react" now
     marks CORE-02 only, "picking and placing with a robot arm" marks CORE-03, "walking on four legs" marks QUAD-01.
  2. C01-W01 (eight motions, `Rox7nBVuzTo`) and C01-W08 (install & first run, `UJiqc7WV-II`) are public and embedded
     on the web companion; the video counter now reads 5 public / 6 coming.
  3. Practice code in two editions with identical code: `Book_C01_Robot_release_v1.6.0.zip` (Korean comments,
     the confirmed release, unchanged) on the ko download page and `Book_C01_Robot_release_v1.6.0_en.zip`
     (English comments, docstrings and README) on the en page; each page also links the other edition. Only
     comment and docstring tokens were replaced; for all 14 .py files the AST (docstrings blanked) and the code
     token stream are identical to the Korean release (`tools/i18n/apply.py`). Both ZIPs are in manifest/SHA256SUMS.
  4. English pages contain no Hangul: static scan (`tools/scan_hangul.py`) and rendered-DOM scan after JS
     (`tools/domscan_en.py`) both 0. English cover/OG images (`cover-*-en.webp`, `og-en.webp`) now show the cover
     text in English with a "Korean edition" label (`tools/make_cover_en.py`); sample figure `C01-S01-en.svg` added.
     Exception outside our control: the YouTube player itself shows each video's own (Korean) title.
  5. English copy rewritten for natural US English across the book, contents, sample, FAQ, buy, course,
     web companion, downloads and QR pages, figure captions/alt text, and 9 English web images.

- **v1.7 (2026-10-09)** — 17 web-only explanatory images (34 files, ko/en) added to the CORE-01 pages; all v1.6
  content kept. Each image comes from one idea-generation technique: mind map, mandal-art, storyboard (×3),
  customer journey map, starbursting, rolestorming, Crazy 8s, reverse brainstorming, TRIZ, SCAMPER, morphological
  analysis, backcasting, affinity diagram, flow map, scenario map. Drawn with the roboco-figure-style rules as SVG
  (generator `figs.py` + SVG sources in `CORE-01_web_figures_V1.7_source.zip`, Pretendard) and rendered to WebP; no AI image generation. Placement: book page (6),
  contents, FAQ, buy, course plans, web companion (5), practice files (2). Captions carry the technique name;
  every image has alt text and a tap-to-enlarge link.

- **v1.6 (2026-10-08)** — All three book-QR videos public: C01-06-00 (`9eBLvXMD51U`), C01-07-00 (`TCCaK7J9d48`),
  C01-25-00 (`CD96tZ2EnUM`); static players on the book page (new "영상으로 먼저 보기"), web companion and QR pages,
  all QR pages indexable and in the sitemap. Digital Package moved under the book folder:
  `ko/books/book-005/downloads/` holds both robot files, `Book_C01_Robot` (start file + Educational Library),
  the two ZIPs, `manifest.json` and `SHA256SUMS.txt`; `assets/downloads/` removed. New download pages (ko/en).
  Printable experiment & mission record sheets (A4 × 3, HTML print view + PDF, ko/en) from Appendix I tables
  plus a web-only challenge sheet. FGI fixes: purchase-first CTA, wrong QR address text corrected, playlist button
  no longer shows when no playlist is set, robot 2 file name aligned to the shipped file, "실습 파일" in every
  CORE-01 sidebar, record sheets linked from the course plan. `.nojekyll` added so `__init__.py` is served.

- **v1.5 (2026-10-08)** — C01-25-00 linked to YouTube (`CD96tZ2EnUM`), embedded statically on the web companion and
  its QR page (now indexable). New robot-structure section with C01-06-00 (exploded view) and C01-07-00 (Port wiring)
  QR pages and poster frames. Robot files `Book-CORE-01-CONTROLS` / `Book-CORE-01-SCRIPT_PART` downloadable, with previews.

- **v1.4 (2026-10-08)** — CORE-01 presented as published (badges, store search links, practice-code download).
  Placeholder sites for CORE-02, CORE-03, QUAD-01, QUAD-02, QUAD-03 (Korean, same page set as CORE-01, DOC-035 TOCs).
  New `course.html` on every RoboCo book: book sets by goal and class schedules for elementary, middle, high school,
  university, and adults. QR video pages moved under each book folder. Home sorts newest first with a separate
  upcoming-series row. Videos and sample pages are now data-driven (`assets/js/media/`).

- **v1.2 (2026-10-08)** — Real CORE-01 cover applied (cover, thumbnail, OG). Book page rewritten for sales:
  manuscript figures removed, outcomes section added, cover subtitle/tagline and publisher (PUBPLE) added.
  Web companion rebuilt as video-first, web-only content; manuscript tables, code, and figures removed.
  TOC page no longer shows PART figures. Unused manuscript SVGs removed from `assets/`.
- **v1.1** — book-005 (CORE-01) pages, learning hub, `/v/C01-25-00/`, home card, sitemap.
