# Build plan: Clarence Baker Jr portfolio website

## 1. What we're building

A professional portfolio website for **Clarence Earl Baker Jr**, a St. Louis–based product manager who is job searching. Its job is to get a recruiter or hiring manager from "who is this?" to "let's talk" in under two minutes.

Every decision about content, design and behavior has already been made and approved. A complete working version exists as one file, **`reference/demo.html`**. Your job is to rebuild it as a clean, organized, well-commented project, add a few launch essentials (section 7), test it (section 9) and put it online with GitHub Pages (section 10).

Open `reference/demo.html` in a browser before starting. It works on its own and loads the files in `assets/`.

---

## 2. What's in this folder

| Path | What it is |
|---|---|
| `CLAUDE.md` | Ground rules for working on this project |
| `PLAN.md` | This plan |
| `README.md` | Finished README for the repository. Keep it, and update the live address and file list if they change. |
| `reference/demo.html` | The approved, working single-file version. **Source of truth.** |
| `screenshots/` | Full-page screenshots of every page, on a laptop (1440 px wide) and a phone (390 px wide). Use them to check your build. |
| `assets/headshot.jpg` | Clarence's photo (339 × 432 px; a sharper one may be swapped in later) |
| `assets/BakerClarence_Resume.pdf` | One-page resume, opened by every Resume button |
| `assets/Brightwater_Market_Alert_Review_Queue.pdf` | Brightwater case study, opened by "View case study" |

---

## 3. Target project structure

```
index.html            ← all page content (structure only, no inline styles or scripts)
css/styles.css        ← all styling
js/script.js          ← page switching, "See more" drop-downs, background dots, menu behavior
assets/
  headshot.jpg
  BakerClarence_Resume.pdf
  Brightwater_Market_Alert_Review_Queue.pdf
  favicon.svg         ← new (see section 7)
  og-image.png        ← new (see section 7)
README.md             ← already written; keep it up to date
```

Keep `reference/` and `screenshots/` out of the published site (either move them out of the repository before publishing or list them in a `.gitignore`).

---

## 4. Technology

- **HTML, CSS and JavaScript only.** No frameworks or build step.
- **Fonts:** Google Fonts. **Spectral** (weights 700, 800) for headings, the name and the CB logo; **Inter** (400, 500, 700) for everything else. Body text is regular weight; headings, menu, buttons and labels are bold (700); the CB logo is 800. Copy the exact `<link>` tags from the demo.
- **Icons:** Font Awesome 6.5.1 brand icons, loaded as two deferred scripts from cdnjs (`brands.min.js` and `fontawesome.min.js`), exactly as in the demo. Used only for the LinkedIn and GitHub icons in the footer.
- **Hosting:** GitHub Pages (free). See section 10.

---

## 5. Site map and content

The site is one HTML file with **three pages** shown one at a time: **Home, Experience and Projects.** Switching pages uses the part of the address after `#` (`#home`, `#experience`, `#projects`). Copy all text exactly from the demo.

### Menu bar (every page)
- Left: the **CB logo** (white letters on a red rounded square, the same red as the Resume button, with a crimson outline; turns full crimson on hover and Tab; links to `#home`).
- Right: **Home, Experience, Projects, Contact** in white text, then a crimson **Resume** button.
- The current page's link is highlighted in solid red with white text.
- **Contact** goes to the Home page and scrolls to the "Let's chat" section; "Contact" stays highlighted.
- Sticky at the top of the screen with a frosted-glass look. Gains a soft shadow once the page is scrolled.

### Home
1. **About section** (two columns on desktop):
   - Left: photo (rounded, 4:5 shape), then two stacked full-width buttons: **See my experience** (solid crimson) and **See my projects** (outlined).
   - Right: name **"Clarence Earl Baker Jr"** (large heading); the line **"Product Manager · St. Louis, MO · Open to relocation"** in crimson; four frosted highlight stats, each a big crimson number (Spectral 700, 30–40 px) with its label (13.5 px) to the right: **38** business-critical applications made operationally ready · **97%** reduction in device discovery issues (7,770+ to 200) · **4** monitoring platforms modernized · **3** governance KPIs defined. They follow the same no-clipping rules as the skill tags: each box is only as wide as its number and label (never wider than the column), boxes sit side by side and wrap to new rows, a label wraps to a second line only when it would otherwise run past its box, and "7,770+ to 200" never splits; then the three-paragraph intro (a larger gray lead line, a paragraph on the path at The Cigna Group, and a short personal line).
2. **Skills and tools:** heading plus five frosted boxes of rounded tags: Product management, Delivery, Data and analytics, Platforms and tools, AI. Five across on screens 1,200 px and wider, fewer per row on smaller screens, one column on phones.
3. **Let's chat:** heading and short note on the left; one frosted box on the right with rows for **Email** (Email me button), **LinkedIn** (Connect button), **Phone** (Call me button, **phones only**) and **Location**, separated by thin lines.

### Experience
- Heading **Experience**, with a **View resume** button on the right.
- Three company groups, newest first. Each group has a heading with dates and location, a thin crimson line on its left, and its role cards below:
  - **The Cigna Group** (Feb 2023 – Nov 2026 · St. Louis, MO), with a one-sentence description, then three role cards: Agile Product Manager, Application Developer, Data Analyst.
  - **SSM Integrated Health Technologies** (May 2022 – Aug 2022 · St. Louis, MO): Application Rationalization Intern.
  - **Edward Jones** (Jul 2021 – Jan 2022 · Remote): Service Division Co-op.
- **Each role card:** dates plus the area worked in (small gray text, left column); job title as the heading; a one-line summary; a **See more** button that opens two boxes side by side, **Responsibilities** and **Achievements** (bulleted). The Agile Product Manager role shows **Achievements** first, then 4 Responsibilities. The button changes to **See less**, and its arrow flips.

### Projects
Two columns on desktop, stacked on phones.

- **Professional projects** (left, wider column), each card with title, dates, description and a **See more** button that reveals **What I did** and **What the outcome was** side by side:
  1. **BC1 Functional SLO and MINC Initiative** (Aug 2025 – Nov 2026), with a crimson plain-English line under the title: "A reliability program for the company's most business-critical applications"
  2. **Monitoring Platform Modernization Program** (May 2025 – Mar 2026). Its "See more" also shows a **"The four migrations"** box: a two-column grid (one column on phones) listing Assure1, SevOne, Tivoli and Prognosis, each with its system change, dates, what it does and its result.
- **Personal projects** (right column), three cards stacked full width (each has a moving preview at the top; the portfolio card's shows the site on a phone screen, switching pages and opening a "See more" section):
  1. **Brightwater Market Case Study:** links **View prototype →** (https://mcvp18.github.io/brightwater-market-alert/) and **View case study →** (the PDF in `assets/`)
  2. **SidelineReel Case Study:** links **View prototype →** (https://mcvp18.github.io/sidelinereel-case-study/) and **View case study →** (https://github.com/MCVP18/sidelinereel-case-study/blob/main/SidelineReel_What_We_Build_Next.md)
  3. **My Portfolio Website:** **View on GitHub →** (https://github.com/MCVP18/cb-portfolio-website)
- Under the grid: a **GitHub** box, "Here's where you can see my repos and the code behind my projects," with a **View my repos** button → https://github.com/MCVP18?tab=repositories

### Footer (every page)
"© 2026 Clarence Baker Jr · St. Louis, MO", then the email address, **LinkedIn and GitHub icons** (gray, crimson on hover, with name tooltips; the words "LinkedIn" and "GitHub" show as a backup if the icons fail to load), and a **Resume** link. The footer has the same frosted glass as the menu bar (blur, grain, bright top edge, thin top border), with a 50% black layer so it's half as bright. Its links get the crimson glow on hover and Tab key focus: a text glow on the email and Resume links, and a glow around the LinkedIn and GitHub icons.

### Links
- **Every link that leaves the site or opens a file opens in a new tab** (`target="_blank" rel="noopener noreferrer"`). That covers LinkedIn, GitHub, "View my repos", both prototypes, both case studies and all three Resume buttons. Only the menu links (which switch pages inside the site) and the Email/Call links (which open the email or phone app) stay in the same tab. Add a check for this to the testing in section 9.
- LinkedIn: https://www.linkedin.com/in/clarence-baker-jr/
- GitHub profile (footer icon): https://github.com/MCVP18
- Email: `mailto:clarencebaker67@gmail.com`. Phone: `tel:+13149432442`.

---

## 6. Design

The site uses a **dark theme only**: no light mode and no theme switch.

### Colors
| Use | Value |
|---|---|
| Page background | `#000000` |
| Main text | `#f1f1f3` |
| Secondary text | `#a3a5ad` |
| Crimson (buttons, outlines, big numbers, dots) | `#dc143c` |
| Lighter crimson for **small** crimson text (links, "See more", box labels, role line, list markers) | `#ef4f69` (meets readability contrast on the dark boxes) |
| Frosted red button fill | `rgba(220,20,60,.62)`, solid `#dc143c` on hover |
| Light crimson tint (hovers) | `rgba(220,20,60,.16)` |
| Crimson glow on hover and Tab key focus (buttons, menu tabs, CB logo, "See more", project previews, footer icons) | `0 0 12px rgba(239,79,105,.6), 0 0 30px rgba(220,20,60,.35)`; "View" links and the footer's email and Resume links use a matching text glow and turn `#ff7088`. Fades in over 0.2 s. |
| Current menu tab: solid red with white text (`--active`) | `rgba(220,20,60,.62)` |

### Frosted-glass recipe
Used on the menu bar, every box and card, the highlight tags and all buttons:
- Very light tint: `rgba(235,235,240,.04)`
- Blur behind: `backdrop-filter: blur(14px) saturate(120%) brightness(.85)` (plus the `-webkit-` version)
- Border `1px solid rgba(255,255,255,.12)`, and a bright top edge: `box-shadow: inset 0 1px 0 rgba(255,255,255,.10)`
- A fine **grain texture** laid over the surface: an inline SVG noise pattern in a `::before` layer (copy it from the demo)

### Type
- Bold (700) only where it counts: headings, the name, the role line, menu links, buttons, "See more", box titles and labels, contact values, migration names and moves, project card links, the plain-English project line and the big highlight numbers. Set by the last section of `styles.css`. Everything else is regular weight. The CB logo is Spectral 800 with a 2 px crimson outline.
- Headings: Spectral 700. Page titles 28–40 px, the name 34–56 px (scales with screen width).
- Body: Inter 400, 16 px, line height 1.6, lines under about 70 characters.
- Smallest text: 12.5 px (skill tags on phones). Nothing smaller.

### Layout
- Content is at most 1,680 px wide, centered, with side padding of `max(3vw, 16px)`. Phones (600 px and below) keep `max(5vw, 16px)`.
- Breakpoints: **900 px** (two-column areas stack) and **600 px** (phone layout).
- **Phone menu:** two rows. Top row has the CB logo on the left and Resume on the right. Bottom row has Home, Experience, Projects and Contact spread evenly. Below 380 px, menu text shrinks slightly.
- On phones, Home stacks as photo → name, role line, highlights and intro → buttons → skills → contact.

---

## 7. Launch essentials to add (not in the demo)

1. **Page title and description:** `<title>Clarence Baker Jr · Product Manager</title>` and a `<meta name="description">` of about 150 characters drawn from the intro.
2. **Link preview for LinkedIn and texts:** Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) and Twitter card tags. Make `assets/og-image.png` (1200 × 630): black background, the name in Spectral, "Product Manager · St. Louis, MO" in crimson, and a faint crimson dots-and-lines pattern.
3. **Favicon:** `assets/favicon.svg`, a simple "CB" monogram in crimson on black.
4. **Clean up demo leftovers:** remove the `data-mode` attribute and its script (dark is the only theme, so define the colors on `:root`), any unused styles left from the old light mode, the old placeholder resume page, and the "VOICE / IDEA / PICTURE" comment block.
5. **Comments:** short, plain-English comments at the top of each CSS section and each JavaScript function, so Clarence can find and edit things.

---

## 8. Behavior (`js/script.js`)

### Page switching
- Show the page that matches the address: `#home` (default), `#experience` or `#projects`. `#contact` and `#about` show Home and scroll to that section.
- Update the highlighted menu link, and scroll to the top on each page change (except for Contact).
- Clicking Contact while already at `#contact` still scrolls to it.
- Leave enough room so the sticky menu never covers a section heading (72 px on desktop, 130 px on phones).

### "See more" drop-downs
- Use native `<details>`/`<summary>` (works with keyboards and screen readers). Hide the default triangle and show the custom chevron and "See more"/"See less" text.

### Background dots (`<canvas>` fixed behind everything)
- **Number of dots:** 65 on phones (under 600 px wide); otherwise `min(180, round(width × height / 8000))`. (Raised after launch prep from the demo's 45 and `min(130, … / 11000)` at Clarence's request.)
- **Movement:** slow random drift. Starting speed `(random − 0.5) × 0.35 × 1.05` per frame on each axis, minimum speed `0.15 × 1.05`, maximum `1.2 × 1.05`, light friction (`× 0.99`), and bounce off screen edges.
- **Lines:** connect dots closer than **130 px**, fading with distance (max opacity 0.24), color `rgb(220,60,90)`.
- **Mouse:** dots within **170 px** of the pointer drift gently toward it, and faint lines connect them to the pointer (max opacity 0.4). Mouse only, ignored for touch.
- **Dots:** 2 px radius, `rgba(220,20,60,.6)`.
- **Screen size changes:** rebuild the dots (wait about 150 ms after resizing stops).
- **Reduced motion:** if the visitor's device asks for reduced motion, draw one still frame and don't animate.
- Cap the drawing resolution at 2× for performance.

### Menu bar
- Add a `raised` class (soft shadow) once the page has scrolled more than 8 px.

---

## 9. Testing checklist (do all of these before launch)

**Every page, every size**
- [ ] Compare each page against the matching image in `screenshots/` on a laptop (1440 px) and a phone (390 px).
- [ ] Resize from 320 px to 1,920 px wide: nothing runs off the screen, no sideways scrolling, and no skill tag or text spills outside its box.
- [ ] Open every "See more" and check the same at the main widths.

**Links and buttons**
- [ ] All three Resume buttons open the resume PDF in a new tab.
- [ ] "View case study" opens the Brightwater PDF; "View prototype" opens the prototype.
- [ ] LinkedIn, GitHub and "View my repos" open the right pages in new tabs.
- [ ] Email me opens a new email; Call me appears only on phones and starts a call.
- [ ] Menu links switch pages; Contact scrolls to "Let's chat" from every page.

**Behavior and look**
- [ ] Dots move smoothly, follow the mouse on a computer, and stay still when reduced motion is on.
- [ ] The phone menu shows two neat rows; nothing is cut off at 320 px.
- [ ] Footer icons load (and the words show if they don't).
- [ ] Keyboard only: Tab reaches every link and button with a visible crimson outline, and Enter opens and closes "See more."

**Quality**
- [ ] No errors in the browser console.
- [ ] Run a Lighthouse check in Chrome's DevTools. Aim for 90+ in Accessibility and Best Practices, and fix anything flagged in red.
- [ ] The link preview looks right (paste the live address into LinkedIn's Post Inspector after launch).

---

## 10. Putting it online (GitHub Pages)

**Ask Clarence before each step that creates or changes anything on GitHub.**

1. **The repository already exists:** https://github.com/MCVP18/cb-portfolio-website (public). The site's address will be **https://mcvp18.github.io/cb-portfolio-website**. It may already contain the README. Pull it first, then add the site files around it.
   - **Optional:** if Clarence renames his GitHub account (for example to `clarence-baker-jr`), the address and every GitHub link change with it, including the Brightwater prototype, "View my repos," the footer icon and "My Portfolio Website." Update all of them in `index.html` if he does.
2. Push the project (without `reference/` and `screenshots/`) to the repository.
3. In the repository: **Settings → Pages → Deploy from a branch → `main` / root.** Wait a minute or two, then open the address.
4. Run the testing checklist again on the live site, including on a real phone.

### Connecting a custom web address later
1. Clarence buys the address (for example `clarencebaker.com`).
2. In **Settings → Pages → Custom domain**, enter it. GitHub adds a `CNAME` file.
3. At the place the address was bought, add the DNS records GitHub's Pages documentation lists (four `A` records for the bare address, and a `CNAME` for `www` pointing to `mcvp18.github.io`). When a custom domain is connected to a project repository like this one, the site moves to the root of that domain..
4. After it connects, tick **Enforce HTTPS** and update `og:url`.

---

## 11. Build order

Do one step at a time. After each one, open the site, compare it with the demo and screenshots, and give Clarence a short plain-language summary.

1. **Set up** the folder structure from section 3, and copy the assets.
2. **Split the demo** into `index.html`, `css/styles.css` and `js/script.js`, keeping the result identical. Confirm it looks and works the same as `reference/demo.html`.
3. **Clean up** the demo leftovers (section 7, item 4) and add plain-English comments.
4. **Add the launch essentials:** title, description, link preview, favicon.
5. **Test** with the full checklist in section 9 and fix anything that fails.
6. **Check `README.md`** still matches the finished project (address, file list, editing steps).
7. **Publish** with GitHub Pages (section 10), with Clarence's go-ahead.
8. **Re-test** on the live site and a real phone.

---

## 12. Still open (not blocking the build)

- A **higher-resolution headshot.** When it arrives, replace `assets/headshot.jpg` (keep the 4:5 shape, at least 800 px wide).
- A **custom web address.** See section 10.
- Whether to **rename the GitHub account.** See section 10, step 1.
