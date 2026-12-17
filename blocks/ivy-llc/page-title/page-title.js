/**
 * Page Title (ivy-llc)
 * | Page Title                         |
 * | Ivy Co-Invest Vehicle LLC          |   row 1: title (any heading or text)
 * | optional sub-heading / intro line  |   row 2: optional
 */
export default function decorate(block) {
  const rows = [...block.children];
  const [titleRow, subRow] = rows;

  const titleText = titleRow?.textContent.trim() || document.title;
  const existing = titleRow?.querySelector('h1, h2, h3');
  const isFirst = !document.querySelector('main h1');

  const heading = document.createElement(isFirst ? 'h1' : (existing?.tagName.toLowerCase() || 'h2'));
  heading.className = 'page-title-heading';
  heading.textContent = existing?.textContent.trim() || titleText;

  block.textContent = '';
  block.append(heading);

  if (subRow && subRow.textContent.trim()) {
    const sub = document.createElement('p');
    sub.className = 'page-title-subtitle';
    sub.innerHTML = subRow.querySelector('div')?.innerHTML || subRow.innerHTML;
    block.append(sub);
  }
}
