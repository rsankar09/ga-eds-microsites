import { getMetadata } from '../../../scripts/aem.js';
import loadFragment from '../../../../../../../Downloads/ivy-llc-eds 4/ivy-llc/scripts/fragment-utils.js';

/**
 * Header (ivy-llc)
 * Authored as the /nav fragment. First section = brand (linked logo image).
 * Optional second section = nav links (none on ivy-llc today).
 */
export default async function decorate(block) {
  const navPath = new URL(getMetadata('nav') || `${window.hlx.sitePath || ''}/nav`, window.location).pathname;
  const fragment = await loadFragment(navPath);
  block.textContent = '';
  if (!fragment) return;

  const nav = document.createElement('nav');
  nav.className = 'header-nav';
  nav.setAttribute('aria-label', 'Main');

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const [brandSection, linksSection] = sections;

  // brand
  const brand = document.createElement('div');
  brand.className = 'header-brand';
  const pic = brandSection?.querySelector('picture') || brandSection?.querySelector('img');
  const link = brandSection?.querySelector('a');
  const home = document.createElement('a');
  home.href = link?.href || '/';
  home.title = 'Home';
  home.setAttribute('aria-label', 'Home');
  if (pic) {
    const img = pic.tagName === 'IMG' ? pic : pic.querySelector('img');
    if (img) { img.loading = 'eager'; if (!img.alt) img.alt = 'Home'; }
    home.append(pic);
  } else if (link) {
    home.textContent = link.textContent;
  }
  brand.append(home);
  nav.append(brand);

  // optional links
  const list = linksSection?.querySelector('ul');
  if (list) {
    list.classList.add('header-links');
    nav.append(list);
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'header-wrapper-inner';
  wrapper.append(nav);
  block.append(wrapper);
}
