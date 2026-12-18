/*
 * Microsite switch (project file, not part of the Adobe boilerplate).
 *
 * Loaded from head.html between aem.js and scripts.js:
 *   <script nonce="aem" src="/scripts/aem.js" type="module"></script>
 *   <script nonce="aem" src="/scripts/site-switch.js" type="module"></script>
 *   <script nonce="aem" src="/scripts/scripts.js" type="module"></script>
 *
 * All microsites share the blocks in /microsites. Each site only brings its look:
 * /<theme>/styles/site.css, scoped to body.site-<theme>.
 *
 * SITES: key = the site's path segment (/content/ga-microsites/<key>, or /<key> on EDS)
 *   theme:  folder holding styles/site.css (defaults to the key)
 *   footer: false → no footer on this site
 */
// Same URL as head.html's aem.js, so this is the same module instance and setup() has
// already set window.hlx.codeBasePath by the time the code below runs.
import './aem.js';

const SHARED_CODE = 'microsites';

const SITES = {
  'ivy-llc': {},
  'ivy2-llc': { theme: 'ivy-llc' },
  'ga-144a': { footer: false },
};

const site = window.location.pathname.split('/')
  .map((seg) => seg.replace(/\.html$/, ''))
  .find((seg) => Object.hasOwn(SITES, seg));

if (site) {
  const { theme = site, footer = true } = SITES[site];
  const base = window.hlx.codeBasePath;

  window.hlx.codeBasePath = `${base}/${SHARED_CODE}`;
  window.hlx.sitePath = `/${site}`;
  document.body.classList.add(`site-${theme}`);
  if (!footer) document.body.classList.add('no-footer');

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = `${base}/${theme}/styles/site.css`;
  document.head.append(css);
}
