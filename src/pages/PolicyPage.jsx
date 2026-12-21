import PageHero from '../components/layout/PageHero';
import { companyContact } from '../data/constants';
import { policyFor, policyPages } from '../design/policies';
import RichText from '../design/RichText';
import { Link, useRouter } from '../router/Router';
import { useManagedContent } from '../studio/content';

export default function PolicyPage() {
  const { path } = useRouter();
  const { settings } = useManagedContent();
  const policy = policyFor(path, settings);
  const sections = [];
  for (const block of policy.body) {
    if (!sections.length || block?.style === 'h2') sections.push([]);
    sections.at(-1).push(block);
  }
  return (
    <article className="[overflow-wrap:anywhere]">
      <PageHero eyebrow="Hadhi Aqua Lines" title={policy.title} description={policy.description} />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_17rem] lg:gap-16 lg:py-16">
        <div className="divide-y divide-slate-200">
          {sections.map((blocks, index) => (
            <section key={blocks[0]?._key || index} className="py-7 first:pt-0">
              <RichText value={blocks} />
            </section>
          ))}
          <section className="pt-7">
            <h2 className="font-heading text-xl font-bold text-[#0e323a]">Contact Hadhi Aqua Lines</h2>
            <address className="mt-3 space-y-1 break-words not-italic leading-7 text-slate-700">
              <p>{companyContact.address}</p>
              <a className="block text-[#076987] underline" href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
              <a className="block text-[#076987] underline" href={`tel:${companyContact.customerCareRaw}`}>{companyContact.customerCare}</a>
            </address>
          </section>
        </div>
        <nav aria-label="Policies" className="rounded-2xl border border-slate-200 bg-white p-4">
          {policyPages.map(({ path: href }) => (
            <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#0e323a] hover:bg-slate-100 aria-[current=page]:bg-cyan-50">
              {policyFor(href, settings).title}
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
