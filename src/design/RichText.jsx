import { PortableText } from '@portabletext/react';
import { safeHref } from './media.js';

function TextLink({ value, children }) {
  const href = safeHref(value?.href);
  return href
    ? <a href={href} className="font-semibold text-[#076987] underline underline-offset-4 hover:text-[#0e323a]">{children}</a>
    : <>{children}</>;
}

const components = {
  block: {
    normal: ({ children }) => <p className="mt-3 first:mt-0">{children}</p>,
    h2: ({ children }) => <h2 className="mt-6 font-heading text-xl font-bold text-[#0e323a] first:mt-0">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-5 font-heading text-lg font-bold text-[#0e323a] first:mt-0">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="mt-4 border-l-4 border-[#0995c2] pl-5 italic first:mt-0">{children}</blockquote>
  },
  list: {
    bullet: ({ children }) => <ul className="mt-3 list-disc space-y-1.5 pl-6 text-left first:mt-0">{children}</ul>,
    number: ({ children }) => <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-left first:mt-0">{children}</ol>
  },
  marks: { link: TextLink }
};

export default function RichText({ value }) {
  if (!Array.isArray(value)) return null;
  const blocks = value.filter(block => block?._type === 'block' && Array.isArray(block.children))
    .map(block => ({
      ...block,
      style: Object.hasOwn(components.block, block.style) ? block.style : 'normal',
      children: block.children.filter(span => span?._type === 'span' && typeof span.text === 'string')
    }));
  if (!blocks.length) return null;
  return (
    <div className="leading-7 text-slate-700 [overflow-wrap:anywhere]">
      <PortableText value={blocks} components={components} />
    </div>
  );
}
