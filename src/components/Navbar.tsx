import { Link, NavLink } from "react-router-dom";
import {
  FaMoon,
  FaSun,
  FaHeart,
  FaShoppingCart,
  FaStore,
} from "react-icons/fa";

interface NavbarProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const Navbar = ({ theme, toggleTheme }: NavbarProps) => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white shadow-md"
        : "text-slate-700 hover:bg-yellow-50 hover:text-yellow-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-yellow-400"
    }`;

  const iconButtonClass =
    "rounded-xl border border-slate-300 bg-white/80 p-3 text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-yellow-400 hover:bg-yellow-50 hover:text-yellow-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-yellow-500 dark:hover:bg-slate-800 dark:hover:text-yellow-400";

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-100 bg-white/85 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white shadow-lg ring-2 ring-yellow-300/40 dark:from-yellow-500 dark:via-yellow-600 dark:to-yellow-700 dark:ring-yellow-500/20">
            <FaStore className="text-lg" />
          </div>

          <div className="min-w-0">
            <h1 className="truncate bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-lg font-extrabold text-transparent sm:text-xl md:text-2xl">
              Baraka Market
            </h1>
            <p className="hidden text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400 sm:block">
              Qulay va tez xarid qiling
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass}>
            Sevimlilar
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            Savat
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/favorites" className={iconButtonClass}>
            <FaHeart />
          </Link>

          <Link to="/cart" className={iconButtonClass}>
            <FaShoppingCart />
          </Link>

          <button onClick={toggleTheme} className={iconButtonClass}>
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
