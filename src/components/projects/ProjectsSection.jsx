import ResponsiveImage from '../ResponsiveImage';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '../../router/Router';
import { useManagedContent } from '../../studio/content.jsx';

export default function ProjectsSection() {
  const { projects } = useManagedContent();
  return (
    <section className="bg-[#f5f8f8] py-16 sm:py-20" id="projects">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0785ad]">Project gallery</p>
            <h2 className="mt-2 font-heading text-2xl font-bold leading-tight text-[#0e323a] sm:text-3xl">Roof profiles in real settings</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">A closer look at OxyFlo roof designs from the product brochure.</p>
          </div>
          <Link href="/projects" className="hidden items-center gap-2 self-start text-sm font-semibold text-[#0785ad] hover:text-[#0e323a] sm:inline-flex sm:self-auto">View project gallery <ArrowRight size={15} /></Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <article key={project.id} className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${index >= 2 ? 'hidden sm:block' : ''}`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 sm:aspect-[4/3]">
                <ResponsiveImage sizes="(min-width: 1380px) 315px, (min-width: 1024px) 24vw, (min-width: 640px) 47vw, 90vw" src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[13px] font-bold text-[#0e323a] shadow-sm">{project.badge}</span>
              </div>
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500"><MapPin size={13} className="text-[#0785ad]" />{project.title.split('•').at(-1)?.trim() || 'Kerala'}</p>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#0e323a]">{project.title.split('•')[0].trim()}</h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600">{project.system}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/projects" className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0e323a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17444d] sm:hidden">See more projects <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
