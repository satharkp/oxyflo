import ResponsiveImage from '../ResponsiveImage';
import { ArrowRight, ExternalLink, MessageSquareQuote, Play, ShieldCheck } from 'lucide-react';
import { testimonialLink } from './testimonialLink';
import { Link } from '../../router/Router';
import { useManagedContent } from '../../studio/content.jsx';

function TestimonialMedia({ item }) {
  const link = testimonialLink(item.videoUrl);
  const photo = item.videoThumbnail || item.image;
  if (!link) {
    return photo ? <ResponsiveImage src={photo} alt={item.customerName + ' testimonial'} className="aspect-video w-full object-cover" /> : null;
  }
  const Icon = link.video ? Play : ExternalLink;
  const label = (link.video ? 'Watch on ' : 'View on ') + link.platform;
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer"
      aria-label={label + ' · ' + item.customerName + ' (opens in a new tab)'}
      className="group relative flex aspect-video flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#0e323a] to-[#0785ad]">
      {photo && (
        <>
          <ResponsiveImage src={photo} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 bg-[#06171b]/15 transition group-hover:bg-[#06171b]/30" />
        </>
      )}
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0785ad] shadow-lg transition group-hover:scale-110">
        <Icon size={20} fill={link.video ? 'currentColor' : 'none'} aria-hidden />
      </span>
      <span className="relative max-w-[90%] truncate rounded-full bg-[#06171b]/85 px-3 py-1 text-xs font-semibold text-white">{label}</span>
    </a>
  );
}

export default function TestimonialsSection() {
  const { testimonials } = useManagedContent();
  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-16 sm:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto grid max-w-[1380px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Customer testimonials</p>
          <h2 id="testimonials-heading" className="mt-2 font-heading text-3xl font-bold leading-tight text-[#0e323a] sm:text-4xl">
            Have an OxyFlo roof? Share your experience.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Choosing a roof is a big decision. First-hand feedback from homeowners and installers can help others choose with confidence.
          </p>
          <Link href="/contact" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0e323a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17444d]">
            Tell us about your roof <ArrowRight size={16} />
          </Link>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={17} className="text-[#0785ad]" />
            <span>Real experiences from OxyFlo customers</span>
          </div>
        </div>

        {testimonials.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {testimonials.slice(0, 2).map((item) => (
              <article key={item.customerName} className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fafb]">
                <TestimonialMedia item={item} />
                <div className="p-6 sm:p-7">
                  <MessageSquareQuote size={25} className="mb-4 text-[#0785ad]" aria-hidden="true" />
                  <p className="text-base leading-7 text-slate-700">“{item.quote}”</p>
                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="font-heading font-bold text-[#0e323a]">{item.customerName}</p>
                    {item.role && <p className="mt-1 text-sm text-slate-500">{item.role}</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-[#0e323a] sm:min-h-[360px] lg:col-span-7">
          <ResponsiveImage src="/catalog/pdf1_img_44.jpg" alt="Stone-coated roofing on a completed home in Kerala" className="absolute inset-0 h-full w-full object-cover opacity-75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06171b]/90 via-[#06171b]/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <MessageSquareQuote size={26} className="mb-3 text-cyan-300" aria-hidden="true" />
            <p className="max-w-xl font-heading text-xl font-semibold leading-snug sm:text-2xl">Your story could help someone find the right roof for their home.</p>
            <p className="mt-2 text-sm text-white/75">Homeowners, builders and installers are welcome to get in touch.</p>
          </div>
        </div>}
      </div>
    </section>
  );
}
