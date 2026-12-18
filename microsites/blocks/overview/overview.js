import { buildLinkList } from '../../scripts/link-list.js';

/**
 * Overview
 * Two-column intro: company description on the left, sidebar on the right.
 *
 * | Overview                                    |                         |
 * | Ivy Co-Invest Vehicle LLC (Ivy) was…        | Quick Links             |
 * | • Life insurance and annuity in-force blocks| - [Press release](…pdf) |
 * | • Pension Risk Transfer                     | - [UK Tax Strategy](…)  |
 * | Through the co-investment framework…        | - [Privacy Notice](…)   |
 *
 * In Universal Editor the two fields arrive as two rows (Description, then Sidebar);
 * both layouts are supported.
 * The sidebar heading is any heading or the first paragraph without a link.
 */
export default function decorate(block) {
  // Document authoring: one row, two columns. Universal Editor: one row per field.
  const rows = [...block.children];
  const [mainCol, asideCol] = rows.length > 1
    ? rows.map((r) => r.firstElementChild || r)
    : [...(rows[0]?.children || [])];

  const layout = document.createElement('div');
  layout.className = 'overview-layout';

  // main copy
  const body = document.createElement('div');
  body.className = 'overview-body';
  if (mainCol) {
    body.append(...mainCol.childNodes);
    // authors may paste "•" bullets as plain lines; turn them into a real list
    body.querySelectorAll('p').forEach((p) => {
      const lines = p.innerHTML.split(/<br\s*\/?>/i).map((l) => l.trim());
      const bullets = lines.filter((l) => /^[•·▪-]\s*/.test(l));
      if (!bullets.length) return;
      const intro = lines.filter((l) => !/^[•·▪-]\s*/.test(l) && l);
      const frag = document.createDocumentFragment();
      if (intro.length) {
        const ip = document.createElement('p');
        ip.innerHTML = intro.join(' ');
        frag.append(ip);
      }
      const ul = document.createElement('ul');
      bullets.forEach((b) => {
        const li = document.createElement('li');
        li.innerHTML = b.replace(/^[•·▪-]\s*/, '');
        ul.append(li);
      });
      frag.append(ul);
      p.replaceWith(frag);
    });
  }
  layout.append(body);

  // sidebar
  if (asideCol && asideCol.textContent.trim()) {
    const aside = document.createElement('aside');
    aside.className = 'overview-aside';
    const anchors = [...asideCol.querySelectorAll('a[href]')];
    const headingSrc = asideCol.querySelector('h2, h3, h4')
      || [...asideCol.querySelectorAll('p')].find((p) => !p.querySelector('a'));

    if (headingSrc) {
      const h = document.createElement('h2');
      h.className = 'overview-aside-heading';
      h.id = 'overview-aside-heading';
      h.textContent = headingSrc.textContent.trim();
      aside.append(h);
      aside.setAttribute('aria-labelledby', h.id);
    }
    if (anchors.length) {
      const list = buildLinkList(anchors);
      list.classList.add('overview-links');
      aside.append(list);
    } else {
      aside.append(...asideCol.childNodes);
    }
    layout.append(aside);
  } else {
    layout.classList.add('overview-single');
  }

  block.textContent = '';
  block.append(layout);
}
