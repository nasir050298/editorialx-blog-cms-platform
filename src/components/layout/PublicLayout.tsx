import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { BookOpenText, LogIn, Menu, Search, X } from "lucide-react";

export function PublicLayout() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Articles", "/articles"],
    ["Categories", "/categories"],
    ["Tags", "/tags"],
    ["Newsletter", "/newsletter"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <div className="editorial-bg min-h-screen overflow-x-hidden">
      <div className="border-b border-edit-line bg-edit-ink py-2 text-sm font-bold text-edit-ivory">
        <div className="mx-auto flex max-w-7xl justify-between gap-4 px-4">
          <span className="truncate">
            EditorialX — Modern Blog & Content Publishing Platform
          </span>

          <span className="hidden lg:inline">
            Articles • Authors • CMS • Newsletter
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-edit-line bg-edit-paper/90 backdrop-blur-xl">
        <nav className="mx-auto max-w-7xl px-4 py-4">
          {/* Top row: logo only on mobile/tablet, logo + desktop nav on xl */}
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex min-w-0 flex-1 items-center gap-3">
              <span className="shrink-0 rounded-2xl bg-edit-ink p-3 text-white">
                <BookOpenText size={24} />
              </span>

              <div className="min-w-0">
                <p className="font-serif text-2xl font-black leading-none sm:text-3xl">
                  EditorialX
                </p>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-edit-orange sm:text-xs">
                  Publishing Platform
                </p>
              </div>
            </Link>

            <div className="hidden rounded-full border border-edit-line bg-white p-1 xl:flex">
              {links.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-black ${
                      isActive
                        ? "bg-edit-ink text-white"
                        : "text-stone-600 hover:text-edit-orange"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              <Link to="/search" className="ed-button-alt">
                <Search size={17} />
                Search
              </Link>

              <Link to="/login" className="ed-button">
                <LogIn size={17} />
                Login
              </Link>
            </div>
          </div>

          {/* Mobile/tablet action row under website name */}
          <div className="mt-4 grid grid-cols-[1fr_1fr_auto] gap-2 xl:hidden">
            <Link
              to="/search"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-edit-line bg-edit-paper px-4 py-3 text-sm font-black text-edit-ink"
            >
              <Search size={17} />
              Search
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-edit-ink px-4 py-3 text-sm font-black text-white"
            >
              <LogIn size={17} />
              Login
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="rounded-full border border-edit-line bg-edit-paper px-4 py-3"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-edit-line bg-edit-paper px-4 py-4 xl:hidden">
            <div className="grid gap-2">
              {links.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-black ${
                      isActive
                        ? "bg-edit-ink text-white"
                        : "bg-white text-stone-700 hover:text-edit-orange"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <Outlet />

      <footer className="border-t border-edit-line bg-edit-ink py-14 text-edit-ivory">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 font-serif text-3xl font-black">
              <BookOpenText className="text-edit-orange" />
              EditorialX
            </div>

            <p className="mt-4 text-stone-300">
              A modern blog, magazine, and CMS frontend platform.
            </p>
          </div>

          <div>
            <h3 className="font-black">Reader</h3>
            <p className="mt-3 text-stone-300">
              Articles
              <br />
              Authors
              <br />
              Categories
              <br />
              Newsletter
            </p>
          </div>

          <div>
            <h3 className="font-black">CMS</h3>
            <p className="mt-3 text-stone-300">
              Drafts
              <br />
              Publishing
              <br />
              Comments
              <br />
              Analytics
            </p>
          </div>

          <div>
            <h3 className="font-black">Tech</h3>
            <p className="mt-3 text-stone-300">
              React
              <br />
              TypeScript
              <br />
              Tailwind
              <br />
              Zustand
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}