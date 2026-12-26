# Changes

## 2026-12-25 — Footer information icons

The footer Visit, Contact, and Registration details now show a small icon beside each line. The icons are inline SVG drawings, so the site does not need an extra icon library.

### Files changed

- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Each footer information line now uses `site-footer__item` with an icon: map pin for the street and region, envelope for the postal address and email, phone for the cell number, Facebook mark for the Facebook link, and a document icon for the registration numbers. Stylesheet links use `?v=footer-icons`.
- [`css/styles.css`](css/styles.css) — Added `.site-footer__item` and `.site-footer__icon` so the icon and text sit on one row.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The footer text was plain. Icons make the address, phone, email, Facebook, and registration lines easier to scan. The icons are marked `aria-hidden="true"` because the text next to them already names the information.

## 2026-12-25 — Footer Facebook link

The footer Contact column now includes a Facebook link under the email address. The link opens the school’s Facebook page in a new tab.

### Files changed

- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Added `<a href="https://www.facebook.com/talemjuniorschool/">Facebook</a>` under `Email: info@talemorg.co.za` in the footer.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The footer already lists the school cell number and email. Adding Facebook there gives families another way to find school news, and every page uses the same footer.

## 2026-12-25 — Only “Welcome to” uses Lobster

The first home-page slide heading still reads **Welcome to / Talem Junior School**. Only the first line, **Welcome to**, uses the Lobster font. **Talem Junior School** keeps the site’s regular heading font.

### Files changed

- [`js/main.js`](js/main.js) — When a slide title has a line break, the first line is wrapped in `<span class="hero-slide__title-lead">`. The title text is still escaped before that HTML is added.
- [`css/styles.css`](css/styles.css) — Lobster now applies to `.hero-slide__title-lead` on the first slide, not to the whole `h1`.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet and `main.js` links use `?v=welcome-lobster` so the browser loads the updated files.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

[`js/data.js`](js/data.js) only stores the heading text: `"Welcome to\nTalem Junior School"`. Font choice belongs in CSS. The earlier rule put Lobster on the entire first-slide heading, including the school name. Wrapping only the first line lets “Welcome to” keep the display style without changing “Talem Junior School”.

## 2026-12-25 — Images load faster

Photos were camera-sized files, so pages such as Gallery had to download tens of megabytes before the pictures appeared. The photos are now resized and compressed, the Gallery grid uses small thumbnails, and the server is told to cache images in the browser.

### Files changed

- [`images/`](images/) — JPEG photos were resized and compressed. Webpage and event photos are at most 1600px on the longest side. Gallery photos used in the lightbox are at most 1920px. The logo [`images/talem-logo-white.png`](images/talem-logo-white.png) was reduced to 192px, which is enough for the header and footer.
- [`images/thumbs/gallery/`](images/thumbs/gallery/) — New folder of Gallery thumbnails, at most 800px on the longest side. The folder and file names match [`images/gallery/`](images/gallery/).
- [`scripts/optimize-images.py`](scripts/optimize-images.py) — Script that resizes photos and rebuilds the thumbnails. Run `python3 scripts/optimize-images.py` from the project root after adding new photos.
- [`js/main.js`](js/main.js) — The Gallery grid now loads thumbnails. Clicking a photo still opens the full image in the lightbox. Later hero slides and later event photos wait until they are needed. If a thumbnail is missing, the grid falls back to the full photo. The fade-in animation now starts as soon as any part of a section is on screen, so a tall Gallery grid is not left invisible.
- [`index.html`](index.html) — Preloads the first hero photo. Below-the-fold photos and the footer logo use `loading="lazy"`. Stylesheet and script links use `?v=fast-images`.
- [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Below-the-fold photos and footer logos use `loading="lazy"`. Stylesheet and script links use `?v=fast-images`.
- [`.htaccess`](.htaccess) — Asks the browser to cache images for a year, and compresses HTML, CSS, and JS. Photo files are already compressed, so they are not gzipped.
- [`.cpanel.yml`](.cpanel.yml) — Copies `.htaccess` to `public_html` during deploy.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

A Gallery thumbnail is only about 14rem tall, but the page was downloading the original 4–5 MB photo for each one. Smaller files mean the server sends less data, so pictures appear sooner. Thumbnails keep the grid light, while the lightbox still shows a larger photo. Caching helps return visits, because the browser can reuse photos it already downloaded. The Gallery grid is now taller than the screen, so the old fade-in rule could leave the photos hidden. Revealing a section as soon as any part of it is visible keeps the Gallery usable.

## 2026-12-25 — First hero heading uses Lobster

The first home-page slide heading, **Welcome to / Talem Junior School**, now uses the Lobster font. The other slide headings keep the site’s regular font.

### Files changed

- [`index.html`](index.html) — Loads the Lobster font from Google Fonts. The stylesheet link uses `?v=hero-lobster-title`.
- [`css/styles.css`](css/styles.css) — The first slide heading uses `font-family: "Lobster", cursive` and a normal weight, because Lobster is a regular-weight display font.
- [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet links use `?v=hero-lobster-title` so the browser loads the updated CSS.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The welcome heading needed a distinct display style. Font choice belongs in CSS, not in [`js/data.js`](js/data.js), because that file only stores the heading text.

## 2026-12-25 — Hero heading breaks after “Welcome to”

The first home-page slide heading now shows **Welcome to** on one line and **Talem Junior School** on the next line.

### Files changed

- [`js/data.js`](js/data.js) — The first slide title is now `"Welcome to\nTalem Junior School"`. The `\n` is a newline in the data string.
- [`js/main.js`](js/main.js) — The slider still escapes the title, then turns each newline into a `<br>` so the heading can wrap where the data asks.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Script links use `?v=hero-title-linebreak` so the browser loads the updated `data.js` and `main.js`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The hero heading was one long line. A line break after “Welcome to” makes the school name easier to read. Putting `<br>` straight into the title would not work, because `escapeHtml()` turns HTML into plain text. The newline is escaped first, then converted into a real line break.

## 2026-12-25 — Gallery now shows the updated photo folders

The Gallery page now lists every photo currently stored in `images/gallery`. Each filter shows the full set for that folder, including the newly added classroom, learner, campus, celebration, trip, health, and birthday pictures. The Big feast filter now matches the renamed `big feast` folder.

### Files changed

- [`js/data.js`](js/data.js) — The gallery list grew from 51 photos to 416. Each entry still has a path and alt text. Older photos keep their original descriptions. New photos use a folder description plus a photo number. Big feast paths now use `images/gallery/big feast/`.
- [`gallery.html`](gallery.html) — The Big feast button now uses `data-filter="big feast"`, which is the real folder name. The button label still reads Big feast.
- [`js/main.js`](js/main.js) — The path-encoding comment now uses the lowercase `big feast` folder name. The gallery still reads the folder from each photo path.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Script links use `?v=gallery-images-refresh` so the browser loads the updated `data.js`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The photo folders were filled with many more pictures, but the site still listed only the old short set. The gallery filter also still looked for `Big feast`, while the folder on disk is now `big feast`. Folder names are the filters, so the button and the paths have to use the same spelling.

## 2026-12-24 — Enquiry subject comes from the dropdown

The Contact form now uses the Subject dropdown as the email subject. The old Programme dropdown is that Subject field, and it includes a new General Information choice. When a parent picks a subject, the school inbox shows that same subject on the email.

### Files changed

- [`contact.html`](contact.html) — The Programme dropdown is now labelled Subject. The first real option is General Information. The field name and id changed from `childAge` to `subject`.
- [`js/main.js`](js/main.js) — The form now checks that a subject was chosen. The error text is “Please choose a subject.”
- [`send-enquiry.php`](send-enquiry.php) — The server accepts the subject codes, including `general`. The chosen subject label is used as the email subject, and it is also written in the email body.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Script links use `?v=enquiry-subject-dropdown` so the browser loads the updated `main.js`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The school needs a subject on each enquiry email. A separate typed subject box was not needed, because the dropdown already says what the enquiry is about. General Information covers questions that are not about one programme.

## 2026-12-24 — Third Term folder order and gallery full-view arrows

The Events page now follows the new Third Term folder order: School trips, then Spring day, then Graduation. In the Gallery, opening a photo shows previous and next arrows so you can move through the photos in that same filter without closing the full view.

### Files changed

- [`js/data.js`](js/data.js) — Third Term events now point at `1.School trips`, `2.spring day`, and `3.Graduation`, and they are listed in that order.
- [`events.html`](events.html) — The page introduction lists school trips and spring day before graduations, matching the new Third Term order.
- [`gallery.html`](gallery.html) — The full-view photo window now has Previous and Next arrow buttons.
- [`js/main.js`](js/main.js) — The gallery full view remembers the photos in the current filter. The arrows, and the left and right keyboard keys, move through those photos only. The arrows hide when a filter has only one photo.
- [`css/styles.css`](css/styles.css) — Styles the full-view arrows, including smaller arrows on phones.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet and script links use `?v=gallery-lightbox-nav` so the browser loads the updated files.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The Third Term folders were renamed with numbers, but the site still looked for the old folder names and still showed Graduation first. Gallery full view also had no way to see the next photo in the same category without closing it.

## 2026-12-24 — Gallery photos no longer show captions

Gallery photos now appear without the short text that used to sit under each picture. Opening a gallery photo also shows the image only, with no caption underneath. Each photo still has alt text, so screen readers can describe the picture.

### Files changed

- [`js/data.js`](js/data.js) — Removed the `caption` field from every gallery photo. Alt text is still there.
- [`js/main.js`](js/main.js) — Gallery cards no longer draw a caption under the photo. The gallery lightbox no longer writes caption text. Each gallery button uses the photo alt text as its accessible name.
- [`gallery.html`](gallery.html) — Removed the lightbox caption line. The enlarged photo dialog is labelled by the photo description instead.
- [`css/styles.css`](css/styles.css) — Removed the unused style for caption text under gallery photos.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet and script links use `?v=gallery-no-captions` so the browser loads the updated files.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The captions sat under every gallery photo and again in the enlarged view. The photos now stand on their own, while alt text still describes each image for accessibility.

## 2026-12-24 — Gallery Birthdays filter for the new photo folder

The Gallery page now has a Birthdays filter. It shows every photo in the new `images/gallery/birthdays/` folder. The Home slider text for the flag photo now describes children waving Namibian flags, matching the picture.

### Files changed

- [`js/data.js`](js/data.js) — Added the 31 birthday photos, with a short caption and alt text for each. The second Home slide alt text now matches the flag photo.
- [`gallery.html`](gallery.html) — Added a Birthdays filter button. The page description now mentions birthdays.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Script links use `?v=gallery-birthdays` so the browser loads the new gallery data.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The birthday photos were added to the gallery folder, but the page still had no Birthdays filter and `data.js` did not list those pictures. Without those updates, the new photos would not appear on the site.

## 2026-12-24 — Home slider text stays clear of arrows on small screens

On phones, the Home hero heading and short label sat under the red previous and next buttons. The slider text is now smaller on narrow screens, and it sits in the space between those buttons so the words stay readable.

### Files changed

- [`css/styles.css`](css/styles.css) — On screens 700px wide and below, the hero heading, label, and paragraph use smaller type. The text block is inset so it no longer runs under the arrows. The arrows themselves are a little smaller on those screens. Below 380px the heading and paragraph shrink a little more.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet links use `?v=hero-mobile-type` so the browser loads the updated CSS.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The arrows are centred on the sides of the slider. On a phone the heading wraps and moves up into that same row, and the large type ran into the buttons. Smaller type and a narrower text column keep the message visible.

## 2026-12-24 — Gallery starts on School, All filter removed

The Gallery page no longer has an All button. School is the first filter and the photos shown when the page opens. Other folder filters still work as before.

### Files changed

- [`gallery.html`](gallery.html) — Removed the All button. School is marked as the active filter.
- [`js/main.js`](js/main.js) — The gallery now draws School photos on load. A filter click shows only that folder. The old “show every photo” check is gone.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Stylesheet and script links use `?v=gallery-school` so the browser loads the new gallery script.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The gallery is now organised by folder. Opening on School shows one clear group of photos, without a separate All view.

## 2026-12-24 — Gallery folders, page photo folders, and unused image cleanup

Gallery photos now live in category folders under `images/gallery/`. The folder name is the gallery filter, so the old `category` key is gone. Photos used on a page were copied into `images/webpages/<page>/`, using the page file name such as `index` or `about`. Loose photos in `images/` and the unused logo files were deleted. Event slideshow photos stay in `images/events/`. The shared white logo stays at `images/talem-logo-white.png`.

### Files changed

- [`images/gallery/`](images/gallery/) — Gallery photos sorted into `school`, `classroom`, `learners`, `Big feast`, `Cultural day`, `Graduation`, `school trips`, `spring day`, and `health`.
- [`images/webpages/`](images/webpages/) — New page folders: `index`, `about`, `programmes`, `gallery`, `events`, `registration`, and `contact`. Each folder holds the photos that page uses.
- [`js/data.js`](js/data.js) — Slider paths now point at `images/webpages/index/`. Gallery paths now point at the gallery folders. The `category` key was removed.
- [`js/main.js`](js/main.js) — Gallery filters read the folder name from each photo path. Folder names with spaces are encoded so those photos still load.
- [`gallery.html`](gallery.html) — Filter buttons now match the gallery folder names. The page banner uses the gallery page copy of the outdoor class photo.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`events.html`](events.html), [`registration.html`](registration.html), [`contact.html`](contact.html) — Page photos and banners now use that page’s `images/webpages/<page>/` copies. About and Contact now use `school-front.jpg` and `school-side.jpg`. Stylesheet and script links use `?v=image-folders`.
- [`images/`](images/) — Unused loose photos and the unused `talem-logo.png` and `talem-logo.jpg` files were deleted.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

Photos were mixed in one folder, and the gallery still asked for old file names that no longer existed. Sorting gallery photos by folder makes the filter match the folder. Giving each page its own photo folder makes it clear which pictures that page uses.

## 2026-12-24 — Registration page with 2027 downloadable forms

Added a Registration page so families can read the enrolment notes and download the 2027 application form and school list. Only the first page of the application form is on the site. The required documents and other enrolment notes appear above the download buttons.

### Files changed

- [`registration.html`](registration.html) — New page. Important notes, including required documents, fees, uniform, and toiletries, come first. Download buttons for the two PDFs come after those notes.
- [`documents/Application_Form_2027.pdf`](documents/Application_Form_2027.pdf) — Application form with page 1 only. The financial agreement page was left off.
- [`documents/Talem_Junior_School_List_2027.pdf`](documents/Talem_Junior_School_List_2027.pdf) — January 2027 school list for download.
- [`css/styles.css`](css/styles.css) — Note box and download card styles. Navigation gap is slightly tighter so the extra Registration link still fits.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`contact.html`](contact.html) — Registration link in the main menu. Stylesheet and script links use `?v=registration`.
- [`index.html`](index.html) — Home call-to-action now includes a Registration forms button.
- [`.cpanel.yml`](.cpanel.yml) — Live deploy now copies `registration.html` and the `documents` folder.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

Families asked for the 2027 registration papers on the website. The notes sit above the download buttons so parents see the required birth certificate and ID copies before they print the forms.

## 2026-12-24 — Add cPanel Git deployment file

Added `.cpanel.yml` so cPanel Git Version Control can copy the live website files into `public_html`. The deploy copies the HTML pages, CSS, JavaScript, images, and `send-enquiry.php`. It leaves out `.git` and this change log.

### Files changed

- [`.cpanel.yml`](.cpanel.yml) — New deploy recipe. It creates the live folders if needed, then copies each public file into `$HOME/public_html`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

cPanel will not deploy a Git repository unless a valid `.cpanel.yml` file is checked in at the top of the repo. Listing each public file also avoids copying the hidden Git folder onto the live site.

## 2026-12-24 — Send contact enquiries to the school mailbox

The contact form now sends a real email to `info@talemorg.co.za`. The page still checks the fields in the browser, then posts them to `send-enquiry.php`. That PHP file checks the fields again and uses the cPanel mail server. The public email on every page is now the school mailbox instead of Hotmail.

### Files changed

- [`send-enquiry.php`](send-enquiry.php) — New server file. It accepts the enquiry, checks the fields, ignores a hidden spam field, and emails `info@talemorg.co.za`.
- [`contact.html`](contact.html) — The form posts to the PHP file. Helper text, success text, and a send-error line were updated. The listed email is now `info@talemorg.co.za`.
- [`js/main.js`](js/main.js) — After the field checks, the form is posted to PHP. Success appears only if the email was sent. The button is disabled while sending.
- [`css/styles.css`](css/styles.css) — Added `.form-error` so a failed send is visible.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`events.html`](events.html) — Footer email is now `info@talemorg.co.za`. Stylesheet and script links use `?v=contact-email`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The old form only checked the fields and never delivered the message. The school office needs each enquiry in the cPanel inbox.

## 2026-12-24 — Throughout the year cards for birthdays and health

The Throughout the year section now uses the subfolders in `images/events/throughout-year/`. Birthdays and Health each have their own card, with the same slideshow, title, description, month, row layout, and click-to-enlarge behaviour as the other event cards.

### Files changed

- [`js/data.js`](js/data.js) — Replaced the single Throughout the year card with Birthdays and Health, pointing at the new subfolders and their photo names.
- [`events.html`](events.html) — Banner text now mentions birthdays and health visits. Script links use `?v=throughout-cards`.
- [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`contact.html`](contact.html) — Script and stylesheet links use `?v=throughout-cards` so the browser loads the new data.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The photos were moved into `birthdays` and `health` folders. Each folder now has its own card, matching the other term events.

## 2026-12-24 — Event cards in rows, full photos, and click-to-enlarge

Each term now shows its event cards in a row of smaller cards. Photos use the full image instead of being cropped to fill a wide card. Clicking a photo opens it in a full-view popup.

### Files changed

- [`css/styles.css`](css/styles.css) — Event lists are rows of smaller cards. Slideshow photos use `object-fit: contain` so the whole picture stays visible. The popup image can grow larger for full view.
- [`js/main.js`](js/main.js) — Clicking an event photo opens the full-view popup. Close, background click, and Escape still dismiss it.
- [`events.html`](events.html) — Added the full-view popup used by the gallery.
- [`index.html`](index.html) — Home recent-activity cards use the same row layout and photo popup.
- [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`contact.html`](contact.html) — Stylesheet and script links use `?v=event-rows` so the browser loads the new files.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The wide cards cropped the school photos. Smaller cards in a row leave room for the full picture, and a click opens that picture large enough to see clearly.

## 2026-12-23 — Show event cards even if folder listing is slow

Event cards now appear straight away from the photo names in `js/data.js`. The page still checks each event folder afterwards so newly added photos can join the slideshow. Script and stylesheet links also use a version tag so the browser loads the new files instead of an older cached copy.

### Files changed

- [`js/main.js`](js/main.js) — Cards are drawn immediately, then refreshed after folder photos are read. File-name decoding is safer.
- [`events.html`](events.html), [`index.html`](index.html), [`about.html`](about.html), [`programmes.html`](programmes.html), [`gallery.html`](gallery.html), [`contact.html`](contact.html) — CSS and JavaScript links now include `?v=events-cards`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

If the browser kept an older `main.js`, or folder listing took too long, the Events page could show headings with no cards and no photos.

## 2026-12-23 — Term event cards with photo slideshows

The Events page no longer splits activities into Upcoming and Past. Events now appear as large cards grouped by First Term, Second Term, Third Term, and Throughout the year. Each card slideshows every photo in that event’s folder, then shows the title, a short description, and the month only. The Home page Recent activities section shows the 3 most recent cards, newest first.

### Files changed

- [`events.html`](events.html) — Upcoming and Past sections were replaced with First Term, Second Term, Third Term, and Throughout the year.
- [`js/data.js`](js/data.js) — Event records now point at the real folders in `images/events/`, with month-only dates and fallback photo names.
- [`js/main.js`](js/main.js) — The page reads every image in each event folder, builds a slideshow, and sorts Home cards by the newest photo date.
- [`css/styles.css`](css/styles.css) — Large event cards, slideshow arrows and dots, and a shorter slideshow on small screens.
- [`index.html`](index.html) — Recent activities now uses the large slideshow cards.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

Families should see school events by term, with all photos for each event, instead of a short upcoming/past list. Dropping extra photos into an event folder is enough for the slideshow to pick them up.

## 2026-12-23 — Shared Home footer on every page

Copied the Home page footer onto About, Programmes, Gallery, Events, and Contact so every page shows the same Visit, Contact, and Registration Number details.

### Files changed

- [`about.html`](about.html) — Footer now matches Home.
- [`programmes.html`](programmes.html) — Footer now matches Home.
- [`gallery.html`](gallery.html) — Footer now matches Home.
- [`events.html`](events.html) — Footer now matches Home.
- [`contact.html`](contact.html) — Footer now matches Home.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The other pages still had older footer wording, such as “Registration” and “P. O. Box 2418, Namibia”. Using one footer keeps the school details the same wherever a visitor looks.

## 2026-12-23 — Pin school map to exact coordinates

The Contact page map now uses the school coordinates `-17.409213, 15.886911` instead of a text address search.

### Files changed

- [`contact.html`](contact.html) — The map iframe, title, and Google Maps link now point at the given coordinates. The coordinates are also listed under School details.
- [`css/styles.css`](css/styles.css) — Added a small style for the “Open this pin in Google Maps” link, made the map a little taller so the pin is easier to see, and kept the map from sitting under the sticky header.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

A text search can land on a nearby street or business. Coordinates drop the pin on the exact campus point.

## 2026-12-23 — Leadership card text contrast

Fixed leadership names and bios on the About page so they stay navy on the white cards inside the navy governance section.

### Files changed

- [`css/styles.css`](css/styles.css) — Navy-section card headings now keep navy text instead of inheriting white.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The navy section set heading colour to white. That made names disappear on the white leadership cards.

## 2026-12-23 — Real school content, programmes page, and photo replacement

Rebuilt the public website from the 2026 school report and replaced every placeholder photo with the school’s own pictures. Confidential board material such as SWOT weaknesses, funding strategy, and internal KPIs was left off the public pages.

### Files changed

- [`index.html`](index.html) — Home page now uses the real school story, enrolment snapshot, programmes, vision, and recent activities.
- [`about.html`](about.html) — History, mission, vision, location, leadership, and registration details from the report.
- [`programmes.html`](programmes.html) — New page for nursery, kindergarten, pre-school, literacy tutorials, and integrated ECD services.
- [`gallery.html`](gallery.html) — Gallery filters now match the real photos: campus, classroom, students, events, and community.
- [`events.html`](events.html) — Past events are taken from dated school photos. Upcoming dates ask families to contact the school.
- [`contact.html`](contact.html) — Real address, administrator contact, registration numbers, and a map of Oshikango.
- [`css/styles.css`](css/styles.css) — Photo page banners, stats, leadership cards, quote block, and map frame. Card text stays navy on white cards, including cards placed on navy sections.
- [`js/data.js`](js/data.js) — Slider, gallery, and event data now point to the school photos.
- [`js/main.js`](js/main.js) — Home page shows recent activities, gallery images lazy-load, and the contact form uses programme names.
- [`images/`](images/) — Placeholder photos removed. Twenty school photos added with clear file names.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The mock site still used sample text and stock photos. The report and attached pictures now give families a public school website with real information.

## 2026-12-23 — White-fill badge used across the site

Switched every page to the white-shield badge. Only the outer white edges were trimmed. The inner white fill, globe, ribbon, and text were left as they are.

### Files changed

- [`images/talem-logo-white.png`](images/talem-logo-white.png) — Outer white corners removed. Inner badge artwork kept.
- [`images/talem-logo.png`](images/talem-logo.png) — Updated to the same trimmed badge so old logo links stay in sync.
- [`index.html`](index.html), [`about.html`](about.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`contact.html`](contact.html) — Header, footer, and favicon now use `talem-logo-white.png`.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The site should use this badge everywhere, with the white inner shield kept and only the extra white edge around the badge removed.

## 2026-12-23 — New logo with transparent inner and outer background

Switched the site to the new white-shield logo and removed both the outer background and the white inner sections.

### Files changed

- [`images/talem-logo-white.png`](images/talem-logo-white.png) — Copy of the new logo before background removal.
- [`images/talem-logo.png`](images/talem-logo.png) — New logo with the outer white background and the inner white shield fill removed. The globe, red ribbon, shield outline, and text stay visible.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

The new logo should sit on the navy header without a white box, including the white area inside the shield.

## 2026-12-23 — Transparent logo background

Removed the black background from the school logo so the shield sits cleanly on the navy header and footer.

### Files changed

- [`images/talem-logo.png`](images/talem-logo.png) — New logo file with a transparent background. The shield, globe, ribbon, and text stay the same.
- [`images/talem-logo.jpg`](images/talem-logo.jpg) — Kept as the original logo with the black background.
- [`index.html`](index.html), [`about.html`](about.html), [`gallery.html`](gallery.html), [`events.html`](events.html), [`contact.html`](contact.html) — Header, footer, and favicon now use the transparent PNG.
- [`css/styles.css`](css/styles.css) — Removed the black box behind the header and footer logos.
- [`CHANGES.md`](CHANGES.md) — Recorded this update.

### Why

JPEG cannot store transparency. The black square around the logo was showing on the navy header, so the outer background was removed and saved as a PNG.

## 2026-12-23 — Talem Junior School mock website

Built a modern multi-page mock website for Talem Junior School. The stack is HTML, CSS, and vanilla JavaScript only. The colours are navy, red, and white. Photos and most text are placeholders that can be replaced later.

### Files added

- [`index.html`](index.html) — Home page with an image slider, welcome copy, age groups, reasons to choose the school, upcoming events, and a visit call-to-action.
- [`about.html`](about.html) — About Us page with the school story, mission, mock staff cards, and a daily rhythm.
- [`gallery.html`](gallery.html) — Gallery page with category filters and a photo lightbox.
- [`events.html`](events.html) — Events page with upcoming and past event cards.
- [`contact.html`](contact.html) — Contact page with a mock enquiry form, school details, and a map placeholder.
- [`css/styles.css`](css/styles.css) — Shared navy, red, and white theme, layout, slider styles, and section animations.
- [`js/data.js`](js/data.js) — Mock slider, gallery, and event data in one place so it is easy to replace later.
- [`js/main.js`](js/main.js) — Mobile menu, home slider, scroll animations, gallery filters, lightbox, and contact form checks.
- [`images/talem-logo.jpg`](images/talem-logo.jpg) — School logo used in the header, footer, and browser tab.
- [`images/placeholder-*.jpg`](images/) — Local placeholder photos for the slider, pages, gallery, staff, and events.
- [`CHANGES.md`](CHANGES.md) — This change log.

### Why

The project folder was empty. These files give Talem Junior School a working mock site that can be opened in a browser and updated later with real photos and school information.

### How to open

From this folder, run a local server, then open `index.html` in the browser. Example:

```bash
python3 -m http.server 8877
```

Then visit `http://127.0.0.1:8877/index.html`.
