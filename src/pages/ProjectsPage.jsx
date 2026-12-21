import ResponsiveImage from '../components/ResponsiveImage';
import ResourceDownloads from '../components/resources/ResourceDownloads';
import { Link } from '../router/Router';
import { MapPin, ShieldCheck, Download, Sparkles } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import { useManagedContent } from '../studio/content.jsx';

export default function ProjectsPage() {
  const { projectGallery: galleryPhotos } = useManagedContent();

  return (
    <div className="bg-[#f8fafb] min-h-screen">
      <PageHero eyebrow="Projects across Kerala" title="Roofing ideas, seen in place" description="Browse completed homes and buildings featuring OxyFlo roof profiles and finishes." />

      {/* Complete Project Photo Gallery */}
      <section className="py-16 md:py-20 bg-[#f4f9fa] border-t border-slate-200">
        <div className="mx-auto max-w-[1380px] px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0995c2]">
              Visual Catalog Documentation
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0e323a]">
              Kerala Architectural Installation Gallery
            </h2>
            <div className="h-1 w-16 mx-auto mt-3 rounded-full" style={{ backgroundColor: 'var(--of-accent, #0995c2)' }} />
            <p className="mt-3 text-sm text-[#4b656e] font-normal">
              Direct high-resolution captures from our brochure documentation across Kerala districts.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ResponsiveImage
                    src={photo.image || photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#06171b]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[13px] font-bold uppercase tracking-wider text-cyan-300">
                    {photo.system || photo.profile}
                  </span>
                  <h4 className="font-heading text-base font-extrabold text-white mt-0.5">
                    {photo.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Master Brochures & Downloads */}
      <ResourceDownloads />
    </div>
  );
}

