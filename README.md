# Clarence Earl Baker Jr — Portfolio Website

The personal portfolio website of **Clarence Earl Baker Jr**, a product manager based in St. Louis, MO.

**Live site:** https://mcvp18.github.io/cb-portfolio-website

The site shows my experience, projects and skills, and how to reach me. It has three pages:

- **Home:** who I am, highlights, skills and tools, and contact details
- **Experience:** my roles at The Cigna Group, SSM Integrated Health Technologies and Edward Jones
- **Projects:** professional programs and personal projects, including the Brightwater Market case study

## Built with

- **HTML, CSS and JavaScript.** No frameworks or build tools, so the site loads fast and is easy to edit.
- **Google Fonts:** Spectral for headings, Inter for body text.
- **Font Awesome:** the LinkedIn and GitHub icons in the footer.
- **GitHub Pages:** free hosting.
- **Claude and Claude Code:** I planned the site like a product (goals, pages, design decisions and a test checklist), then built it step by step with AI.

## Project structure

```
index.html        Page content
css/styles.css    Look and layout (colors, fonts, frosted glass, phone layout)
js/script.js      Behavior (page switching, menu shadow, background dots)
assets/           Photo, resume PDF, case study PDF, project preview GIFs, icon and link preview image
PLAN.md           The build plan: goals, pages, design decisions and test checklist
CLAUDE.md         Ground rules used while building the site with Claude Code
```

## Making changes

- **Change text:** edit `index.html`. Each page and section is labeled with a comment.
- **Swap the photo:** replace `assets/headshot.jpg` with a new photo of the same name. A 4:5 shape (portrait) at least 800 pixels wide works best.
- **Update the resume:** replace `assets/BakerClarence_Resume.pdf` with a new PDF of the same name (the underscore matters), then raise the `?v=` number on the three Resume links in `index.html` so browsers open the new file right away.
- **Change colors or spacing:** edit `css/styles.css`. The main colors are listed at the top of the file.
- **After changing `styles.css` or `script.js`:** raise the `?v=` number on its line in `index.html` (for example `?v=2` to `?v=3`). Browsers keep a saved copy of these files for up to 10 minutes; the new number makes them fetch the updated file right away.
- **Change the background dots:** edit the "Settings you can tweak" lines in `js/script.js` (how many dots, how far apart, how fast they move).
- **Change the link preview** (what shows when the site is shared on LinkedIn or in a text): edit the title, description and `og:` tags at the top of `index.html`. If the site's address changes, update `og:url` and the two image addresses there too.

## Publishing

The site publishes automatically from the `main` branch with GitHub Pages. After pushing a change, wait a minute or two, then refresh the live site.

## Contact

- Email: clarencebaker67@gmail.com
- LinkedIn: https://www.linkedin.com/in/clarence-baker-jr/
- GitHub: https://github.com/MCVP18
