import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaShoppingCart } from "react-icons/fa";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      {/* IMAGE */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* NEW BADGE */}
        {product.isNew && (
          <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-3 py-1 text-xs font-bold text-white shadow-md">
            New
          </span>
        )}

        {/* ICONS */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <button className="rounded-full bg-white/90 p-3 text-slate-700 shadow transition-all duration-300 hover:scale-110 hover:bg-yellow-50 hover:text-yellow-600 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-yellow-400">
            <FaHeart />
          </button>

          <button className="rounded-full bg-white/90 p-3 text-slate-700 shadow transition-all duration-300 hover:scale-110 hover:bg-yellow-50 hover:text-yellow-600 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-yellow-400">
            <FaShoppingCart />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        {/* CATEGORY + RATING */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400">
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-sm font-medium text-yellow-500">
            <FaStar />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* TITLE */}
        <h3 className="line-clamp-1 text-lg font-bold text-slate-900 dark:text-white">
          {product.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {product.description}
        </p>

        {/* PRICE */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-yellow-600 dark:text-yellow-400">
              ${product.price}
            </span>

            {product.oldPrice && (
              <span className="text-sm text-slate-400 line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Stock: {product.stock}
          </span>
        </div>

        {/* BUTTON */}
        <Link
          to={`/product/${product.id}`}
          className="mt-5 block rounded-2xl bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:from-yellow-500 hover:to-yellow-700 dark:from-yellow-500 dark:to-yellow-700"
        >
          Batafsil ko‘rish
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
