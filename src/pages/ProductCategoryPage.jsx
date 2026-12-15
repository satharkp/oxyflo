import { Link, useRouter } from '../router/Router';
import { ArrowLeft } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import ProductCard from '../components/products/ProductCard';
import { useManagedContent } from '../studio/content.jsx';

export default function ProductCategoryPage() {
  const { params } = useRouter();
  const { categories, products, isLoading } = useManagedContent();
  const category = categories.find((item) => item.id === params.categoryKey);

  if (!category && isLoading) {
    return <div className="min-h-[60vh] bg-[#f8fafb]" aria-live="polite">Loading category…</div>;
  }

  if (!category) {
    return (
      <div className="min-h-[60vh] bg-[#f8fafb]">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Category not found</p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#0e323a]">This product group may have moved.</h1>
          <Link href="/products" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#0e323a] px-5 text-sm font-semibold text-white hover:bg-[#17444d]">
            Browse all categories
          </Link>
        </div>
      </div>
    );
  }

  const isRoofingCategory = ['stone', 'upvc'].includes(category.id);
  const fittingProduct = products.find((product) => product.id === 'waterproof-accessories');
  const categoryProducts = products.filter((product) => product.category === category.id
    && !(isRoofingCategory && product.id === 'waterproof-accessories'));

  return (
    <div className="min-h-screen bg-[#f8fafb]">
      <PageHero
        eyebrow={category.subtitle || 'OxyFlo product category'}
        title={category.title}
        description={category.description || 'Explore products in this category.'}
      />
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <Link href="/products" className="mb-7 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#0785ad] hover:text-[#0e323a]">
            <ArrowLeft size={16} /> All product categories
          </Link>

          {isLoading ? (
            <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-600">Loading products…</p>
          ) : categoryProducts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categoryProducts.map((item) => <ProductCard item={item} key={item.id} />)}
            </div>
          ) : (
            <p className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-600">
              No products are currently available in this category.
            </p>
          )}

          {fittingProduct && isRoofingCategory && (
            <div className="mt-14 border-t border-slate-200 pt-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0785ad]">Matching fittings</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0e323a]">
                Fittings for {category.title}
              </h2>
              <p className="mb-6 mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Ridge and flashing components designed for this roofing type.
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <ProductCard item={fittingProduct} />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
