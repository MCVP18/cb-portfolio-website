/* ==========================================================================
   Clarence Baker Jr — portfolio website behavior
   --------------------------------------------------------------------------
   1. Page switching (Home, Experience, Projects, Contact)
   2. Menu bar shadow when scrolling
   3. Light and dark theme
   4. Background dots
   The "See more" drop-downs need no script: they use the browser's own
   <details> element, styled in styles.css.
   ========================================================================== */

// Everything sits inside { } so these names don't clash with anything else.
{

 /* ------------------------------------------------------------------------
    1. Page switching
    The part of the address after "#" decides which page shows:
    #home (default), #experience or #projects.
    #contact and #about show Home and scroll down to that section.
    ------------------------------------------------------------------------ */
 const pages = ['home', 'experience', 'projects'];

 // Shows the right page, highlights its menu link and scrolls into place.
 function show() {
  let id = location.hash.slice(1), jump = null;
  const navId = id;
  if (id === 'about') { id = 'home'; jump = document.getElementById('about-me'); }
  if (id === 'contact') { id = 'home'; jump = document.getElementById('contact-me'); }
  if (!pages.includes(id)) id = 'home';

  // Show only the matching page
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === 'p-' + id));

  // Highlight the current menu link ("Contact" stays highlighted on #contact)
  document.querySelectorAll('nav a').forEach(a => {
   if (a.getAttribute('href') === '#' + (navId === 'contact' ? 'contact' : id) && !a.classList.contains('btn')) a.setAttribute('aria-current', 'page');
   else a.removeAttribute('aria-current');
  });

  // Jump to the section, or back to the top for a new page
  if (jump) jump.scrollIntoView(); else window.scrollTo(0, 0);
 }

 addEventListener('hashchange', show);
 show();

 // Clicking "Contact" when the address is already #contact still scrolls to it.
 document.querySelectorAll('a[href="#contact"]').forEach(a => a.addEventListener('click', () => {
  if (location.hash === '#contact') show();
 }));


 /* ------------------------------------------------------------------------
    2. Menu bar shadow
    Adds the "raised" class (a soft shadow) once the page scrolls past 8 px.
    ------------------------------------------------------------------------ */
 const hdr = document.querySelector('header');

 // Turns the shadow on or off depending on how far the page has scrolled.
 const lift = () => hdr.classList.toggle('raised', scrollY > 8);
 addEventListener('scroll', lift, { passive: true });
 lift();


 /* ------------------------------------------------------------------------
    3. Light and dark theme
    The small script at the top of index.html already picked a theme
    (a saved choice, otherwise the device setting). The sun / moon button
    switches themes and saves the choice on this device. Until someone
    presses it, the site keeps following the device setting, even if that
    setting changes while the page is open.
    ------------------------------------------------------------------------ */
 const root = document.documentElement;
 const themeBtn = document.getElementById('themeBtn');
 const deviceLight = matchMedia('(prefers-color-scheme: light)');

 // The choice saved with the button, or null if there isn't one.
 function savedTheme() {
  let m = null;
  try { m = localStorage.getItem('theme'); } catch (e) {}
  return m === 'light' || m === 'dark' ? m : null;
 }

 // Shows a theme and updates the button's label to match.
 function setTheme(mode) {
  root.setAttribute('data-mode', mode);
  const label = 'Switch to ' + (mode === 'light' ? 'dark' : 'light') + ' theme';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
  dispatchEvent(new Event('themechange'));   // lets the dots redraw in the new colors
 }

 themeBtn.addEventListener('click', () => {
  const mode = root.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', mode); } catch (e) {}
  setTheme(mode);
 });

 deviceLight.addEventListener('change', () => {
  if (!savedTheme()) setTheme(deviceLight.matches ? 'light' : 'dark');
 });

 setTheme(root.getAttribute('data-mode') === 'light' ? 'light' : 'dark');


 /* ------------------------------------------------------------------------
    4. Background dots
    Crimson dots drift slowly on a <canvas> behind the page. Dots that are
    close together are joined by faint lines, and dots near the mouse
    drift toward it. If the visitor's device asks for reduced motion,
    one still picture is drawn instead. The colors come from the
    --net-... settings in styles.css, so they change with the theme.
    ------------------------------------------------------------------------ */

 // Settings you can tweak
 const LINK = 130;     // join two dots with a line if they're closer than this (px)
 const REACH = 170;    // dots closer than this to the mouse drift toward it (px)
 const SPEED = 1.05;   // overall speed multiplier
 const PHONE_DOTS = 65;    // number of dots on phones (screens under 600 px wide)
 const MAX_DOTS = 180;     // most dots on larger screens
 const SPACING = 8000;     // one dot per this many square pixels of screen (smaller = more dots)

 const c = document.getElementById('net'), x = c.getContext('2d');
 const still = matchMedia('(prefers-reduced-motion: reduce)');
 let W, H, dots = [], dpr = 1;
 const mouse = { x: -9999, y: -9999 };   // off screen until the mouse moves

 // Dot and line colors, read from styles.css for the current theme.
 let lineColor, dotFill, lineA, dotA;
 function readColors() {
  const s = getComputedStyle(root), v = n => s.getPropertyValue(n).trim();
  lineColor = v('--net-line') || '220,60,90';
  dotFill = v('--net-dot') || '220,20,60';
  lineA = parseFloat(v('--net-line-a')) || .24;
  dotA = parseFloat(v('--net-dot-a')) || .6;
 }
 readColors();

 // When the theme changes, pick up the new colors (and redraw the still picture).
 addEventListener('themechange', () => { readColors(); if (still.matches) frame(); });

 // Sizes the canvas to the window and scatters a fresh set of dots.
 function setup() {
  dpr = Math.min(devicePixelRatio || 1, 2);   // cap sharpness at 2x for speed
  W = innerWidth; H = innerHeight;
  c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = W < 600 ? PHONE_DOTS : Math.min(MAX_DOTS, Math.round(W * H / SPACING));
  dots = Array.from({ length: n }, () => ({
   x: Math.random() * W, y: Math.random() * H,
   vx: (Math.random() - .5) * .35 * SPEED, vy: (Math.random() - .5) * .35 * SPEED
  }));
 }

 // Moves the dots one step and draws them, their lines and the mouse lines.
 function frame() {
  x.clearRect(0, 0, W, H);
  const moving = !still.matches;

  // Move each dot
  for (const d of dots) {
   if (moving) {
    const mx = mouse.x - d.x, my = mouse.y - d.y, md = Math.hypot(mx, my);
    if (md < REACH && md > 1) { d.vx += mx / md * .02; d.vy += my / md * .02; }   // pull toward mouse
    d.vx *= .99; d.vy *= .99;                                                       // light friction
    const sp = Math.hypot(d.vx, d.vy);
    if (sp < .15 * SPEED) { d.vx += (Math.random() - .5) * .05; d.vy += (Math.random() - .5) * .05; }   // never stop
    if (sp > 1.2 * SPEED) { d.vx *= 1.2 * SPEED / sp; d.vy *= 1.2 * SPEED / sp; }                     // speed limit
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > W) d.vx *= -1;   // bounce off the edges
    if (d.y < 0 || d.y > H) d.vy *= -1;
   }
  }

  // Draw lines between nearby dots, lines to the mouse, then the dots
  for (let i = 0; i < dots.length; i++) {
   const a = dots[i];
   for (let j = i + 1; j < dots.length; j++) {
    const b = dots[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
    if (dd < LINK) { x.strokeStyle = `rgba(${lineColor},${(1 - dd / LINK) * lineA})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
   }
   const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
   if (md < REACH) { x.strokeStyle = `rgba(${lineColor},${(1 - md / REACH) * lineA * 5 / 3})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(mouse.x, mouse.y); x.stroke(); }   // mouse lines: a little stronger
   x.fillStyle = `rgba(${dotFill},${dotA})`; x.beginPath(); x.arc(a.x, a.y, 2, 0, Math.PI * 2); x.fill();
  }

  if (moving) requestAnimationFrame(frame);   // keep animating
 }

 // Rebuild the dots when the window size changes (waits until resizing stops).
 let rt;
 addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { setup(); if (still.matches) frame(); }, 150);
 });

 // Follow the mouse (touch is ignored), and forget it when it leaves the page.
 addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } });
 document.addEventListener('pointerleave', () => { mouse.x = -9999; mouse.y = -9999; });

 // If the reduced-motion setting changes while the page is open, follow it.
 still.addEventListener('change', () => { if (!still.matches) requestAnimationFrame(frame); else frame(); });

 setup();
 requestAnimationFrame(frame);
}
