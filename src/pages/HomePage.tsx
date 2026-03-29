import productsData from "../data/products.json";
import ProductsGrid from "../components/ProductsGrid";
import type { Product } from "../types/product";

const HomePage = () => {
  const products = productsData as Product[];

  return (
    <div>
      <section className="mb-8 rounded-3xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-amber-700 px-6 py-12 text-white shadow-xl dark:from-yellow-600 dark:via-amber-700 dark:to-slate-950 sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-100">
          Yangi to‘plam
        </p>

        <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
          Kundalik hayot uchun zamonaviy mahsulotlarni kashf eting
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-yellow-50 sm:text-base">
          Baraka Market orqali elektronika, aksessuarlar, kiyim-kechak va uy
          uchun kerakli mahsulotlarni qulay tarzda toping.
        </p>
      </section>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Ommabop mahsulotlar
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Jami {products.length} ta mahsulot mavjud
          </p>
        </div>
      </div>

      <ProductsGrid products={products} />
    </div>
  );
};

export default HomePage;
