# Task list: change the red accent color to a lighter blue

The site's accent color is crimson red. This task replaces every red element with a lighter blue.

## 1. Work in a new branch

Make every change in a branch called `blue-branch`. Start it from `main`:

```powershell
git checkout main
git pull
git checkout -b blue-branch
```

## 2. Blue colors to use

Each red value has one blue value that replaces it.

| What it is | Red now | Blue replacement |
|---|---|---|
| Main accent (`--accent`) | `#dc143c` | `#3b9cff` |
| Accent for small text (`--accent-text`) | `#ef4f69` | `#7ab8ff` |
| See-through accent (in `rgba`) | `rgba(220,20,60,…)` | `rgba(59,156,255,…)` |
| Glow color (in `rgba`) | `rgba(239,79,105,…)` | `rgba(122,184,255,…)` |
| Link hover color | `#ff7088` | `#a3cfff` |

Keep each `rgba` transparency number (the last number, such as `.62` or `.35`) the same. Change only the color numbers.

## 3. Checklist

Line numbers refer to `css/styles.css` unless another file is named.

- [ ] **Nav bar buttons:** `.btn`, `.btn.primary` and `.btn.ghost`, including the Resume button (lines 124–133). These use the shared color variables, so updating the variables at the top of the file (lines 26–30) changes them.
- [ ] **Menu options**
  - [ ] Current-tab highlight `--active` (line 30)
  - [ ] `nav a[aria-current=page]` rule (line 117)
  - [ ] Menu hover glow (line 121)
- [ ] **Glow elements:** change the colors written directly into each `box-shadow` / `text-shadow` glow at lines 109, 121, 133, 237, 298, 306, 324 and 330. Also update `--lift` (line 47) and `--tint` (line 29).
- [ ] **Background dots:** in `js/script.js` line 79, change
  `lineColor = '220,60,90'` and `dotFill = '220,20,60'` to blue values, for example `lineColor = '90,170,255'` and `dotFill = '59,156,255'`.
- [ ] **Links:** `a { color: var(--accent-text) }` (line 66) follows the variable. Also change the hover color `#ff7088` at lines 298 and 324.
- [ ] **Site logo (the "CB" box in the menu bar):** `.brand` (lines 107–109). Its fill and border use the variables. Its hover glow is one of the glows listed above.
- [ ] **Browser tab logo (favicon):** edit `assets/favicon.svg`.
  - [ ] **Make it match the site logo.** Use a blue rounded square (`#3b9cff`) with white "CB" letters. Right now it has crimson letters on black.
  - [ ] Update the comment on line 2 so it describes the new colors.
- [ ] **Other red parts that change with the variables.** Check that each one turned blue:
  - big numbers on Home (`.proof b`)
  - left border on each company (`.company`)
  - "See more" buttons
  - list bullets
  - keyboard focus outlines (`:focus-visible`)
- [ ] **Comments:** update the comments that say "crimson" or "red" (lines 26–30, 106, 116 and 397) and the "red, green, blue" note in `js/script.js`.
- [x] **Portfolio card preview (follow-up):** `assets/portfolio-preview.gif` and `.png` were re-recorded in blue with `.claude/record-phone-preview.ps1` (stage: `.claude/record-phone-preview.html`), and the card's `?v=` went from 6 to 7. Run the script again after any visual change to the site.

## 4. Questions for Clarence before starting

These aren't in the original request, so they need a decision first:

- `reference/demo.html` is called the "source of truth" in `CLAUDE.md`, and it probably uses red too. Should it be changed to blue as well?
- `assets/og-image.png` is the picture that shows when the site link is shared, and it may have red in it. Should it be rebuilt in blue with `.claude/make-og-image.html`?

## 5. How to check the work

- [ ] Start the local preview (see `.claude/launch.json`) and open the Home, Experience and Projects pages.
- [ ] Hover over the menu links, buttons, the CB logo, text links and footer icons. Each glow should be blue.
- [ ] Check that the moving background dots and lines are blue.
- [ ] Check that the browser tab icon matches the CB logo in the menu bar.
- [ ] Check the site on a phone-sized screen too.
- [ ] Search `css/`, `js/` and `assets/favicon.svg` for each of these values. You should find none:
  `dc143c`, `ef4f69`, `ff7088`, `220,20,60`, `239,79,105`, `220,60,90`
