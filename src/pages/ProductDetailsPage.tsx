import { useParams } from "react-router-dom";
import productsData from "../data/products.json";
import type { Product } from "../types/product";
import { FaStar } from "react-icons/fa";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const products = productsData as Product[];

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-md dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Product not found
        </h1>
      </div>
    );
  }

  return (
    <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {product.category}
        </span>

        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
          {product.title}
        </h1>

        <div className="mt-4 flex items-center gap-2 text-amber-500">
          <FaStar />
          <span className="font-medium">{product.rating}</span>
        </div>

        <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
          {product.description}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            ${product.price}
          </span>

          {product.oldPrice && (
            <span className="text-lg text-slate-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Stock: {product.stock}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
            Add to Cart
          </button>

          <button className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
