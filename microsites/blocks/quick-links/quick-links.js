import { buildLinkList } from '../../scripts/link-list.js';

/**
 * Quick Links
 * Original: left column (.main-content-left) with h2.quick-link-text and a list of documents.
 *
 * Universal Editor fields (one row each):
 *   Heading  "Quick Links:"
 *   Links    bulleted list of document links
 * The first row without a link is the heading; every link in the block becomes a list item.
 */
export default function decorate(block) {
  const rows = [...block.children];
  const headingRow = rows.find((r) => !r.querySelector('a') && r.textContent.trim());
  const anchors = [...block.querySelectorAll('a[href]')];

  const layout = document.createElement('div');
  layout.className = 'quick-links-layout';
  const col = document.createElement('div');
  col.className = 'quick-links-main';

  if (headingRow) {
    const h2 = document.createElement('h2');
    h2.className = 'quick-links-heading';
    h2.id = 'quick-links-heading';
    h2.textContent = headingRow.textContent.trim();
    col.append(h2);
  }

  const nav = document.createElement('nav');
  nav.setAttribute('aria-labelledby', headingRow ? 'quick-links-heading' : '');
  if (!headingRow) nav.setAttribute('aria-label', 'Quick links');
  nav.append(buildLinkList(anchors));
  col.append(nav);

  layout.append(col);
  block.textContent = '';
  block.append(layout);
}
