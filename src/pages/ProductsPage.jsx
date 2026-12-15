import { useState, useMemo } from 'react';
<<<<<<< HEAD
=======
import { productCategories } from '../data/products';
>>>>>>> 98531f9 (CORS resloved)
import { Link } from '../router/Router';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import ProductCard from '../components/products/ProductCard';
import { useManagedContent } from '../studio/content.jsx';

export default function ProductsPage() {
<<<<<<< HEAD
  const [activeFilter, setActiveFilter] = useState(null);
  const { products, categories, isLoading } = useManagedContent();
=======
  const [activeFilter, setActiveFilter] = useState('all');
  const { products } = useManagedContent();
>>>>>>> 98531f9 (CORS resloved)

  const productBelongsToCategory = (product, categoryId) => {
    const additionalCategories = product.additionalCategories || [];
    if (categoryId === 'rainwater-cutter') {
      return product.id === 'rainwater-cutter' || product.category === categoryId || additionalCategories.includes(categoryId);
    }
    return product.category === categoryId
      || additionalCategories.includes(categoryId)
      || (product.id === 'waterproof-accessories' && ['stone', 'upvc'].includes(categoryId));
  };
  const visibleProducts = useMemo(() => {
    if (!activeFilter) return [];
    return products.filter((product) => productBelongsToCategory(product, activeFilter)
      && !(['stone', 'upvc'].includes(activeFilter) && product.id === 'waterproof-accessories'));
  }, [products, activeFilter]);

  const fittingProduct = products.find((product) => product.id === 'waterproof-accessories');
  const categoryProductCount = (categoryId) => products.filter((product) => productBelongsToCategory(product, categoryId)
    && !(['stone', 'upvc'].includes(categoryId) && product.id === 'waterproof-accessories')).length;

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
              const selected = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveFilter(category.id)}
                  aria-pressed={selected}
                  className={`group overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0785ad] focus-visible:ring-offset-2 ${selected ? 'border-[#0785ad] ring-2 ring-[#0785ad]' : 'border-slate-200 hover:border-[#0785ad]/60'}`}
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#f4f8f9]">
                    <img src={category.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0785ad]">{category.subtitle}</p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#0e323a]">{category.title}</h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{category.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0785ad]">
                      {selected ? 'Showing this category' : 'View products'}
                      <ArrowRight size={16} />
                    </span>
                    <span className="mt-2 block text-xs text-slate-500">{isLoading ? 'Loading products…' : `${count} ${count === 1 ? 'product' : 'products'}`}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {activeFilter && (
        <section className="py-12 md:py-16" aria-live="polite">
          <div className="mx-auto max-w-[1380px] px-4 md:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Selected category</p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-[#0e323a] sm:text-3xl">
                  {categories.find((category) => category.id === activeFilter)?.title}
                </h2>
              </div>
              <button type="button" onClick={() => setActiveFilter(null)} className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0e323a] transition hover:border-[#0785ad] hover:text-[#0785ad]">
                Back to categories
              </button>
            </div>
            {isLoading ? (
              <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-600">Loading products…</p>
            ) : visibleProducts.length ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProducts.map((item) => <ProductCard item={item} key={item.id} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-600">
                No products are currently available in this category.
              </p>
            )}
            {fittingProduct && ['stone', 'upvc'].includes(activeFilter) && (
              <div className="mt-14 border-t border-slate-200 pt-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Matching fittings</p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-[#0e323a]">
                  Fittings for {activeFilter === 'stone' ? 'Stone-Coated Steel' : 'UPVC 4-Layer Composite Sheets'}
                </h3>
                <p className="mt-2 mb-6 max-w-2xl text-sm leading-6 text-slate-600">
                  This ridge and flashing system is available for the selected roofing type.
                </p>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <ProductCard item={fittingProduct} />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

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
              <Link href="/estimator" className="rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:brightness-110" style={{ backgroundColor: '#0995c2' }}>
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
