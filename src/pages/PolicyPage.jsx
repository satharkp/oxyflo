import PageHero from '../components/layout/PageHero';
import { companyContact } from '../data/constants';
import { policies } from '../data/policies';
import { Link } from '../router/Router';

export default function PolicyPage({ policy }) {
  return (
    <article>
      <PageHero eyebrow="Hadhi Aqua Lines" title={policy.title} description={policy.description} />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_17rem] lg:gap-16 lg:py-16">
        <div className="divide-y divide-slate-200">
          {policy.sections.map(([heading, ...paragraphs]) => (
            <section key={heading} className="py-7 first:pt-0">
              <h2 className="font-heading text-xl font-bold text-[#0e323a]">{heading}</h2>
              {paragraphs.map(text => <p key={text} className="mt-3 leading-7 text-slate-700">{text}</p>)}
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
          {Object.entries(policies).map(([href, item]) => (
            <Link key={href} href={href} aria-current={item === policy ? 'page' : undefined}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#0e323a] hover:bg-slate-100 aria-[current=page]:bg-cyan-50">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
