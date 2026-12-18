import { getMetadata } from '../../../scripts/aem.js';
import loadFragment from '../../scripts/fragment-utils.js';

/**
 * Footer
 * Authored as the /footer fragment:
 *   section 1: company name (bold) + postal address lines
 *   section 2: logo image linked home
 *   section 3 (optional): copyright / legal text
 */
export default async function decorate(block) {
  // sites without a footer (e.g. ga-144a) are flagged by scripts/site-switch.js
  if (document.body.classList.contains('no-footer')) {
    block.textContent = '';
    const footer = block.closest('footer');
    if (footer) footer.hidden = true;
    return;
  }

  const footerPath = new URL(getMetadata('footer') || `${window.hlx.sitePath || ''}/footer`, window.location).pathname;
  const fragment = await loadFragment(footerPath);
  block.textContent = '';
  if (!fragment) return;

  const inner = document.createElement('div');
  inner.className = 'footer-inner';

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const roles = ['footer-address', 'footer-brand', 'footer-legal'];

  sections.forEach((section, i) => {
    const part = document.createElement('div');
    part.className = roles[i] || 'footer-extra';
    while (section.querySelector('.default-content-wrapper')?.firstChild) {
      part.append(section.querySelector('.default-content-wrapper').firstChild);
    }
    if (!part.children.length) part.append(...section.childNodes);
    inner.append(part);
  });

  // render the address as semantic <address>
  const addressPart = inner.querySelector('.footer-address');
  if (addressPart) {
    const address = document.createElement('address');
    address.append(...addressPart.childNodes);
    addressPart.append(address);
  }

  const logo = inner.querySelector('.footer-brand a');
  if (logo) { logo.setAttribute('aria-label', 'Home'); logo.title = 'Home'; }

  block.append(inner);
}
