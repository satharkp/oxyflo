import { RoofingDetail } from '../components/ResponsiveImage';
import { ArrowRight, Layers3, MapPin, Shield, Factory, ClipboardCheck, LifeBuoy, Home, Building2, Warehouse } from 'lucide-react';
import { Link } from '../router/Router';
import { companyContact } from '../data/constants';
import PageHero from '../components/layout/PageHero';

const offerings = [
  { icon: Layers3, title: 'Roofing products', text: 'UPVC sheets, stone-coated profiles, and matching roof accessories.' },
  { icon: Shield, title: 'Project consultation', text: 'Guidance to compare roofing options against site conditions, structural requirements, and design needs.' },
  { icon: Factory, title: 'Manufacturing and quality', text: 'OxyBuild describes its range as manufactured and supplied with quality checks throughout production.' },
  { icon: ClipboardCheck, title: 'Installation guidance', text: 'Technical guidance and quality checks help customers follow the recommended installation standards.' },
  { icon: LifeBuoy, title: 'Customer and after-sales support', text: 'The team offers product assistance and after-sales support for roofing enquiries.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8fafb]">
      <PageHero eyebrow="About OxyFlo · Hadhi Aqua Lines" title="Roofing made for Kerala homes and businesses" description="A local roofing range with architectural steel and UPVC profiles, color choices, and product guidance from our Palakkad team." />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0785ad]">Our company</p>
            <h2 className="mt-2 font-heading text-3xl font-bold leading-tight text-[#0e323a] sm:text-4xl">A roofing range from Hadhi Aqua Lines.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">OxyFlo is the roofing brand presented by OxyBuild Group, with Hadhi Aqua Lines serving customers from Palakkad. The range covers UPVC sheets, stone-coated roofing profiles, and roofing accessories for residential, commercial, and industrial projects.</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">OxyBuild Group’s published services include product manufacturing and supply, project consultation, installation guidance, quality checks, and after-sales support. From its Palakkad base, the team helps customers compare profiles and discuss project requirements.</p>
            <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0e323a] px-5 text-sm font-semibold text-white transition hover:bg-[#17444d]">Talk to our team <ArrowRight size={15} /></Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <RoofingDetail alt="Close view of a stone-coated roof profile" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-[#0e323a] shadow-sm"><MapPin size={14} className="text-[#0785ad]" />Palakkad, Kerala</div>
          </div>
        </div>
      </section>

      <section className="bg-[#eef6f8] py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">
            <img src="/catalog/oxybuild-founder.webp" alt="Founder of OxyBuild Group" loading="lazy" className="aspect-[4/4.15] w-full object-cover object-top" />
          </div>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0785ad]">The people behind OxyFlo</p>
            <h2 className="mt-2 font-heading text-3xl font-bold leading-tight text-[#0e323a] sm:text-4xl">Built around practical roofing needs.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">OxyFlo is presented by OxyBuild Group, with Hadhi Aqua Lines serving customers from Palakkad, Kerala. The team’s published approach brings product supply together with guidance through selection, installation and after-sales support.</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">The range serves residential, commercial and industrial projects, with roofing profiles and accessories for different building needs. Get in touch to discuss your roof, compare available products and confirm current specifications.</p>
            <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0e323a] px-5 text-sm font-semibold text-white transition hover:bg-[#17444d]">Discuss your project <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0785ad]">What we offer</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0e323a] sm:text-3xl">A profile for the way you want to build.</h2>
          </div>
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Home, title: 'Residential', text: 'Roof profiles and accessories for homes, verandas and car porches.' },
              { icon: Building2, title: 'Commercial', text: 'Product options for shops, offices and other commercial buildings.' },
              { icon: Warehouse, title: 'Industrial', text: 'Roofing solutions for sheds, warehouses and industrial spaces.' },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <Icon size={20} className="text-[#0785ad]" />
                <h3 className="mt-3 font-heading font-bold text-[#0e323a]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {offerings.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-[#0785ad]"><Icon size={20} /></span>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#0e323a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-10 sm:py-12">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0785ad]">Visit or get in touch</p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-slate-600"><MapPin size={16} className="mt-1 shrink-0 text-[#0785ad]" />{companyContact.address}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${companyContact.customerCareRaw}`} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-[#0e323a] hover:bg-slate-50">Call {companyContact.customerCare}</a>
            <Link href="/products" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#078eb7] px-4 text-sm font-semibold text-white hover:bg-[#087b9e]">Browse products <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
