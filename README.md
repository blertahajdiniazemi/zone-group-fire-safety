# Zone Group Fire & Safety — monitored-system build (Albanian)

**Website zyrtar:** https://fire-safety.zonegroup-ks.com/

A complete fire-protection and life-safety website. Plain HTML, CSS and
JavaScript. No build tools, no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

This is the sibling site to **Zone Real Estate**. It deliberately shares
that site's bones — the same three typefaces, the same scroll-reveal, the
same sticky bar, the same card and modal proportions, the same
right-edge signature column, the same flow-right rule on the dividers.
The colour system and the motion vocabulary are what make it a different
company.

---

## The design decisions

**Same skeleton, different nervous system.** Real Estate moves like
liquid: blobs wobble, panels form as droplets, the gauge meniscus
overshoots and settles. Fire & Safety moves like a system under
supervision: a signal travels a loop, nodes acknowledge, status LEDs
arm. The overshoot curve is flattened from `1.28` to `1.12` for exactly
this reason — the sibling should feel playful, this one should feel
controlled. If you add anything later, make it acknowledge rather than
bounce.

**Red used as emphasis, never as atmosphere.** The obvious answer for a
fire company is a lot of red, and it's the wrong one — it reads as an
emergency-news website, not as the people you hire before there's an
emergency. `#E55353` appears on primary buttons and active states and
almost nowhere else. `#FF8A4C` is used as an outline and an accent, and
is never a filled background. The page is overwhelmingly `#160D0D` with
`#251212` panels, and the two brand colours land where a decision is
being asked for.

**Signature: the live system diagram.** In the hero. Detectors report to
the panel, the panel drives the outputs, the outputs open the escape
route. Every part is phased off one 8.4-second cycle, so it reads as a
single signal moving through a system rather than four separate blinks.
It is the page's one bold element; everything around it stays quiet.

**Paired with it, the zone column.** Down the right edge on wide
screens, styled as a fire panel's zone board. Each section of the page
is a zone: its LED goes red once you've passed it and amber while you're
inside it. It doubles as navigation — the entries are clickable.

**No panic anywhere.** No flashing, no sirens, no hazard stripes, no
flames, no shaking. The single perpetual animation is a 4.4-second
"system healthy" breath on the status LEDs. Everything else responds to
you: scroll, hover, focus.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Ambient masses | Behind everything | Four blurred masses on 47s–71s cycles over a faint floor-plan survey grid. Unequal periods, so the pattern effectively never repeats. |
| Surfacing | All content | Rises from below and sharpens into focus. Staggered by `data-delay` so a group arrives in sequence. |
| System diagram | Hero | One 8.4s cycle. Signal dashes chase the wire paths, nodes acknowledge, the panel LEDs light, the escape route draws in. |
| Zone column | Right edge, ≥1400px | LEDs arm as you pass each section. Also the scroll readout. |
| Signal dividers | Between sections | Two lines travelling right at different speeds. Scroll velocity feeds `--signal`, which lifts them slightly. |
| Detection chain | "Nga detektimi te reagimi" | The rail fills left to right and the five stages arm in sequence, once, when you reach the section. |
| Pointer sweep | Desktop only | A detector's coverage area following the cursor, lagging heavily. |
| Card hover | Service cards | Border warms, a scan line crosses the artwork, the corner LED comes up. |
| Sector tiles | "Siguri për çdo objekt" | The left edge lights top-to-bottom, like a zone coming online. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place — nothing gets stuck invisible or half-armed.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Your phone number, email, all services, sectors, steps and form options | **Yes — this is your file** |
| `images/` | The illustrations | **Yes — put photos here** |
| `index.html` | Page structure and the fixed section copy | Only to change section headings |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the cards, the modal and the form | No |
| `safety.js` | The motion engine | No |
| `build_images.py` | Regenerates the illustration set | No |

---

## Step 1 — Your contact details

At the top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const CONTACT_EMAIL = "info@zonegroup-ks.com";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled, and what the WhatsApp
button uses: country code, then digits only, no spaces, no `+` needed
but harmless. Change these two and the number updates in the header, the
footer, every service panel and the quote form at once.

**CONTACT_EMAIL** is the address the quote form composes to. Set it to a
mailbox someone actually reads.

## Step 2 — Your services

Each service is one block in the `services` list in `content.js`:

```js
{
  title: "Detektim tymi",
  tag: "Tym",
  summary: "Një ose dy fjali në kartelë.",
  points: ["Tri pika", "të shkurtra", "në kartelë"],
  image: "images/detektim-tymi.svg",
  details: "Teksti i gjatë kur hapet paneli.",
  includes: ["Lista", "Çfarë përfshin"],
  where: "Një fjali: ku përdoret zakonisht."
},
```

- **To add one:** copy a block from `{` to `}` including the comma after
  it, paste, change the values.
- **To remove one:** delete the whole block and its comma.

There are nine now, which fills three rows of three neatly on a laptop.
Twelve would also fill cleanly; ten or eleven leave a gap in the last
row.

**One thing that will quietly break if you ignore it:** the "Kërko
ofertë për këtë" button inside each service panel ticks the matching box
in the quote form by matching the **first word** of the service title
against the `quoteOptions` list further down the file. If you rename
`"Detektim tymi"` you should rename its option too, or the button will
jump to the form without ticking anything. Nothing crashes; it just
stops being helpful.

## Step 3 — The rest of the copy

Also in `content.js`:

- `sectors` — the building types, with an `icon` name. The available
  icons are listed in the comment above the list; using a name that
  isn't there falls back to a generic building rather than breaking.
  Twelve items fill two rows exactly.
- `reasons` — the "Pse Zone Fire & Safety" grid. Six items fill their
  rows at every width. Four or eight also work.
- `steps` — the numbered process. Eight items fill two rows of four.
- `buildingTypes` and `quoteOptions` — the dropdown and the tick boxes
  in the quote form.

Section headings and the two long "Detektim & alarm" / "Ndriçim &
evakuim" passages live in `index.html`, because they're written once and
rarely touched. They're plain text — search for the sentence you want to
change.

## Step 4 — Your own photos

The site ships with drawn technical illustrations so it looks finished
straight away. To use real photographs:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `panel-zjarri.jpg`, not `panel zjarri të ri.jpg`. Web
   servers handle ë and ç in filenames badly.
3. Change that service's `image:` line to match exactly.

Resize photos to about 1200px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

If a filename doesn't match, that card shows a placeholder instead of
breaking.

**What to photograph:** fire alarm panels, smoke and heat detectors,
manual call points, emergency luminaires, exit signage, extinguishers
and hose cabinets, technicians testing equipment, clean installations,
technical rooms, corridors and stairwells. **What not to:** flames,
burning buildings, firefighting action, panic. The company should look
like a life-safety systems integrator, not an emergency news channel.

### The illustrations
`build_images.py` regenerates the whole set from line-art definitions.
Run `python3 build_images.py` after editing it. You will not need this
unless you want new drawings in the same style.

---

## Step 5 — How the quote form works

There is no server and no database. The form validates in Albanian,
composes a readable request, and hands it to WhatsApp, email or the
clipboard — the visitor chooses. Nothing about anyone is collected or
stored by the page.

This is deliberate: it keeps the site free to host, keeps you out of
data-protection obligations, and means the request lands somewhere you
already check. The trade-off is that you have no record of requests that
someone started and abandoned.

Required fields are name, phone, building type and at least one service.
The phone check only counts digits and asks for eight — Kosovo numbers
get written a dozen different ways, and a strict pattern rejects more
real customers than it catches typos.

---

## Step 6 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g.
   `zone-fire-safety`. This is a separate repository from Zone Real
   Estate — the two sites share a design language, not a codebase.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two at
   `https://yourusername.github.io/zone-fire-safety/`

## Step 7 — Your own domain (optional)

1. Buy a domain (~$10–15/year) from Namecheap, Cloudflare or Porkbun.
2. Add a file named `CNAME` — no extension — containing just your domain
   on one line: `fire-safety.zonegroup-ks.com`
3. Point the domain at GitHub. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
4. Back in **Settings → Pages**, enter your domain and tick **Enforce
   HTTPS** once it appears (usually within an hour).

## Making updates later

Edit `content.js`, upload it to your repository, done. You can edit it
directly on GitHub — click the file, click the pencil, edit, commit. The
live site updates within a minute or two.

---

## Tuning the design

Everything is centralised at the top of `style.css`, in `:root`. Nothing
below that block hardcodes a brand colour, so changing a token here
changes it everywhere:

```css
--background: #160D0D;
--surface:    #251212;
--primary:    #E55353;
--secondary:  #FF8A4C;
--text:       #FFF0EB;
```

Everything else — the raised surfaces, the borders, the dim text, the
glows — is derived from those five. The only place a brand hex appears
outside this file is inside the two SVG data-URIs (the select arrow in
`style.css` and the fallback artwork in `script.js`), because a data-URI
can't read a CSS variable. If you change `--primary` or `--secondary`,
search for the old hex in those two files.

**To calm the whole thing down:** lower the `opacity` values on
`.field__mass--a` through `--d`. To slow it, increase their animation
durations.

**To change the diagram's tempo:** every animation in the hero schematic
runs on `8.4s`. Change all of them together or the signal will fall out
of step with the nodes.

**To make the settle bouncier or flatter:** `--settle` in `:root`. Raise
the third number (currently `1.12`) toward `1.28` to move it back toward
the Real Estate feel; lower it to `1` to take the acknowledgement out
entirely.

**To turn off the pointer sweep:** delete the `<div class="sweep">` line
from `index.html`.

**To hide the zone column:** delete the `<nav class="zonepanel">` block
from `index.html`. The rest of the page doesn't depend on it.

---

## Security

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- Nothing about visitors is collected or stored. They read the page,
  and they call, message or email you.

---

## A note on the copy

The site describes what the systems do and how they're chosen, and it
avoids two things on purpose.

It doesn't use fear. No burning buildings, no statistics about deaths,
no urgency manufactured out of someone's anxiety. People hiring a fire
company already understand the stakes; the job of the site is to
demonstrate competence.

It doesn't over-claim. Wording like *"mund të integrohet sipas projektit
dhe kërkesave teknike"* and *"nuk japim garanci të përgjithshme pa e parë
objektin"* is there because the alternative — promising every
integration and every product category — is both untrue and the kind of
thing a technically literate client notices immediately. If the company
adds a product line or a certification, say so specifically; don't
loosen the general wording.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://fire-safety.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
