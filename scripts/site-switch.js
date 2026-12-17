/*
 * Microsite switch (project file, not part of the Adobe boilerplate).
 *
 * Loaded from head.html between aem.js and scripts.js:
 *   <script nonce="aem" src="/scripts/aem.js" type="module"></script>
 *   <script nonce="aem" src="/scripts/site-switch.js" type="module"></script>
 *   <script nonce="aem" src="/scripts/scripts.js" type="module"></script>
 *
 * For a page under /ivy-llc (EDS) or /content/ga-microsites/ivy-llc (AEM author), it points
 * window.hlx.codeBasePath at /ivy-llc, so the unchanged boilerplate loads that site's blocks,
 * fonts, lazy styles and icons from the site folder. Other pages are untouched.
 *
 * To add a site: create its folder and add the name to SITE_FOLDERS.
 */
// Same URL as head.html's aem.js, so this is the same module instance and setup() has
// already set window.hlx.codeBasePath by the time the code below runs.
import './aem.js';

const SITE_FOLDERS = ['ivy-llc'];

const site = window.location.pathname.split('/')
  .map((seg) => seg.replace(/\.html$/, ''))
  .find((seg) => SITE_FOLDERS.includes(seg));

if (site) {
  window.hlx.codeBasePath = `${window.hlx.codeBasePath}/${site}`;
  window.hlx.sitePath = `/${site}`;
  document.body.classList.add(`site-${site}`);

  const theme = document.createElement('link');
  theme.rel = 'stylesheet';
  theme.href = `${window.hlx.codeBasePath}/styles/site.css`;
  document.head.append(theme);
}
