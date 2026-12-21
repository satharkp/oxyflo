import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router/Router';
import { useManagedContent } from '../studio/content';
import { homeInitialValue } from './homeDefaults';
import { imageUrl, safeHref } from './media';
import RichText from './RichText';

export function HomeButton({ label, href, secondary = false }) {
  const url = safeHref(href);
  if (!url || typeof label !== 'string' || !label.trim()) return null;
  const Destination = url.startsWith('/') && !/[?#]/.test(url) ? Link : 'a';
  const style = secondary
    ? 'border border-white/50 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20'
    : 'gap-2 bg-[#0995c2] text-white shadow-lg shadow-black/20 transition hover:bg-[#087fa6]';
  return (
    <Destination href={url} className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-bold ${style}`}>
      {label}{!secondary && <ArrowRight size={17} className="shrink-0" aria-hidden />}
    </Destination>
  );
}

function CustomSection({ section }) {
  const image = imageUrl(section.image, 1280, 960);
  const centred = section.layout === 'centre';
  const desktop = image && !centred ? 'max-w-[1380px] md:grid-cols-2' : 'max-w-3xl';
  const photoOrder = section.layout === 'right' ? 'md:order-last' : 'md:order-first';
  const mobilePhoto = section.mobileLayout === 'none' ? 'hidden md:block'
    : section.mobileLayout === 'below' ? 'order-last' : 'order-first';

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className={`mx-auto grid items-center gap-7 px-5 sm:px-8 lg:gap-16 ${desktop}`}>
        {image && (
          <img className={`aspect-[4/3] w-full rounded-2xl object-cover ${photoOrder} ${mobilePhoto}`}
            src={image} alt={section.imageAlt || ''} width="1280" height="960"
            srcSet={`${imageUrl(section.image, 640, 480)} 640w, ${image} 1280w`}
            sizes={centred ? '(min-width: 768px) 704px, 95vw' : '(min-width: 1380px) 626px, (min-width: 768px) 45vw, 95vw'}
            loading="lazy" decoding="async" />
        )}
        <div className={`min-w-0 [overflow-wrap:anywhere] ${centred ? 'text-center' : ''}`}>
          {section.eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">{section.eyebrow}</p>}
          <h2 className="font-heading text-3xl font-bold leading-tight text-[#0e323a] sm:text-4xl">{section.title}</h2>
          {section.body?.length > 0 && <div className="mt-5"><RichText value={section.body} /></div>}
          <div className="mt-7 empty:hidden">
            <HomeButton label={section.primary} href={section.href} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeSections({ components }) {
  const { settings } = useManagedContent();
  const sections = Array.isArray(settings?.sections) && settings.sections.length ? settings.sections : homeInitialValue.sections;
  const used = new Set();

  return sections.map((section, index) => {
    if (!section || section.visibility === 'hidden') return null;
    const custom = section._type === 'customSection';
    // A section may still be incomplete, or duplicated while its type is being changed.
    if (custom) {
      if (typeof section.title !== 'string' || !section.title.trim()) return null;
    } else {
      if (!Object.hasOwn(components, section.kind) || used.has(section.kind)) return null;
      used.add(section.kind);
    }

    const Block = custom ? CustomSection : components[section.kind];
    const key = section._key || index;
    const content = custom ? <Block section={section} /> : <Block />;
    if (section.visibility === 'desktop') return <div key={key} className="hidden md:block">{content}</div>;
    if (section.visibility === 'mobile') return <div key={key} className="md:hidden">{content}</div>;
    return <Fragment key={key}>{content}</Fragment>;
  });
}
