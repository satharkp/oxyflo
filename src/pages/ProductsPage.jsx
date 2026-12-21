import ResponsiveImage from '../components/ResponsiveImage';
import { Link } from '../router/Router';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import { useManagedContent } from '../studio/content.jsx';

export default function ProductsPage() {
  const { products, categories, isLoading } = useManagedContent();

  const categoryProductCount = (categoryId) => products.filter((product) => product.category === categoryId
    && !(product.id === 'waterproof-accessories' && ['stone', 'upvc'].includes(categoryId))).length;

  return (
    <div className="bg-[#f8fafb] min-h-screen">
      <PageHero eyebrow="OxyFlo product range" title="Roofing profiles for homes and industry" description="Choose a product family to explore the profiles, materials, and accessories in that group." />

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Browse by category</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0e323a] sm:text-3xl">Choose a product family</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const count = categoryProductCount(category.id);
              return (
                <Link
                  key={category.id}
                  href={`/product-categories/${encodeURIComponent(category.id)}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#0785ad]/60 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0785ad] focus-visible:ring-offset-2"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#f4f8f9]">
                    <ResponsiveImage src={category.image} alt={category.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0785ad]">{category.subtitle}</p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#0e323a]">{category.title}</h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{category.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0785ad]">
                      View products <ArrowRight size={16} />
                    </span>
                    <span className="mt-2 block text-xs text-slate-500">{isLoading ? 'Loading products…' : `${count} ${count === 1 ? 'product' : 'products'}`}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <h2 className="mt-10 text-xl font-bold text-[#0e323a]">All products</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {products.map(item => (
              <li key={item.id}>
                <Link className="text-[#076987] hover:underline" href={`/products/${item.id}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-4 md:px-8">
          <div className="rounded-3xl p-8 text-white shadow-xl sm:p-12 md:flex md:items-center md:justify-between md:gap-8" style={{ backgroundColor: '#06171b' }}>
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <ShieldCheck size={14} /> Warranty varies by product
              </div>
              <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">Looking for custom project cuts or purlin guidelines?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Warranty terms differ across profiles. Contact Hadhi Aqua Lines to confirm the applicable cover, product availability, and installation guidelines for your selection.
              </p>
            </div>
            <div className="mt-6 flex shrink-0 flex-wrap gap-3 md:mt-0">
              <Link href="/estimator" className="rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:brightness-110" style={{ backgroundColor: 'var(--of-accent, #0995c2)' }}>
                Launch Roof Estimator
              </Link>
              <Link href="/contact" className="rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-xs font-bold text-white transition hover:bg-white/20">
                Order Free Sample Box
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
