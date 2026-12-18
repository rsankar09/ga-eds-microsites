/**
 * Link list helper for the overview sidebar (ivy-llc).
 * | Quick Links                                      |
 * | Quick Links                                      |  row 1: heading (optional)
 * | [Ivy launch press release](/…/press.pdf)         |  each further row: one link
 * | [UK Tax Strategy Policy](/…/tax.pdf)             |
 *
 * A bullet list of links in a single cell also works.
 * Variants: (horizontal) lays links out in a row.
 */

const FILE_TYPES = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip'];

function fileType(href) {
  try {
    const ext = new URL(href, window.location).pathname.split('.').pop().toLowerCase();
    return FILE_TYPES.includes(ext) ? ext : null;
  } catch (e) {
    return null;
  }
}

/** Builds the decorated <ul> from a list of anchors. Exported for site blocks. */
export function buildLinkList(anchors) {
  const ul = document.createElement('ul');
  ul.className = 'quick-links-list';
  anchors.forEach((a) => {
    const li = document.createElement('li');
    const link = a.cloneNode(true);
    link.className = 'quick-links-link';
    link.closest('.button-container')?.classList.remove('button-container');

    const type = fileType(link.href);
    if (type) {
      link.dataset.fileType = type;
      link.target = '_blank';
      link.rel = 'noopener';
      const badge = document.createElement('span');
      badge.className = 'quick-links-type';
      badge.textContent = type.toUpperCase();
      const sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = ` (${type.toUpperCase()}, opens in a new tab)`;
      link.append(badge, sr);
    } else if (link.origin !== window.location.origin) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    li.append(link);
    ul.append(li);
  });
  return ul;
}
