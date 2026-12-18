/*
 * Microsite switch (project file, not part of the Adobe boilerplate).
 * Loaded from head.html between aem.js and scripts.js.
 *
 * SITES maps a site (its path segment) to the code folder it uses.
 * Blocks, styles and fonts load from the folder; nav/footer load from the site's own path.
 */
import './aem.js';

const SITES = {
  'ivy-llc': 'ivy-llc',
  'ivy2llc': 'ivy-llc', // option A: own copy. Option B: change to 'ivy-llc'
};

const site = window.location.pathname.split('/')
  .map((seg) => seg.replace(/\.html$/, ''))
  .find((seg) => Object.hasOwn(SITES, seg));

if (site) {
  const folder = SITES[site];
  window.hlx.codeBasePath = `${window.hlx.codeBasePath}/${folder}`;
  window.hlx.sitePath = `/${site}`;
  document.body.classList.add(`site-${folder}`);

  const theme = document.createElement('link');
  theme.rel = 'stylesheet';
  theme.href = `${window.hlx.codeBasePath}/styles/site.css`;
  document.head.append(theme);
}