import { policies } from '../data/policies.js';
import { sitePages } from './routes.js';

export const policyPages = sitePages.filter(({ path }) => Object.hasOwn(policies, path));

export function hasBody(blocks) {
  return Array.isArray(blocks) && blocks.some(block =>
    block?._type === 'block' && Array.isArray(block.children) &&
    block.children.some(span => span?._type === 'span' && typeof span.text === 'string' && span.text.trim())
  );
}

// The editor and the built-in fallback start with the same policy wording.
function defaultBody(sections) {
  return sections.flatMap((section, i) => section.map((text, j) => ({
    _type: 'block', _key: 'section' + i + 'line' + j,
    style: j === 0 ? 'h2' : 'normal', markDefs: [],
    children: [{ _type: 'span', _key: 'text', text, marks: [] }]
  })));
}

const fallback = Object.fromEntries(policyPages.map(({ path, key }) => {
  const { title, description, sections } = policies[path];
  return [path, { key, title, description, body: defaultBody(sections) }];
}));

export function policyFor(path, settings) {
  if (!Object.hasOwn(fallback, path)) return undefined;
  const page = fallback[path];
  const edit = settings?.legal?.[page.key];
  const title = typeof edit?.title === 'string' && edit.title.trim();
  const description = typeof edit?.description === 'string' && edit.description.trim();
  return {
    title: title || page.title,
    description: description || page.description,
    body: hasBody(edit?.body) ? edit.body : page.body
  };
}
