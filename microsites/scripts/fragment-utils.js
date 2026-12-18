import { decorateMain } from '../../scripts/scripts.js';
import { loadSections } from '../../scripts/aem.js';

/**
 * Fetches a content fragment (e.g. /nav, /footer) and decorates it.
 * shared by all microsites; imports the root scripts.js / aem.js so only one instance of each runs.
 */
export default async function loadFragment(path) {
  if (!path || !path.startsWith('/')) return null;
  const resp = await fetch(`${path.replace(/(\.plain)?\.html$/, '')}.plain.html`);
  if (!resp.ok) return null;

  const main = document.createElement('main');
  main.innerHTML = await resp.text();

  // make relative media paths absolute to the fragment location
  const base = new URL(path, window.location);
  main.querySelectorAll('img[src^="./media_"], source[srcset^="./media_"]').forEach((el) => {
    const attr = el.tagName === 'IMG' ? 'src' : 'srcset';
    el[attr] = new URL(el.getAttribute(attr), base).href;
  });

  decorateMain(main);
  await loadSections(main);
  return main;
}
