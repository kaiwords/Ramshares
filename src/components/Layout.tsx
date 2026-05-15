import { Link, Outlet } from "react-router-dom";
import { site } from "@/lib/site.config";
import { adminAvailable } from "@/lib/admin-client";

export function Layout() {
  const showAdmin = adminAvailable();

  return (
    <div className="min-h-screen flex flex-col font-sans text-ink-700 antialiased">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-paper/75 border-b border-ink-100/70">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <Link to="/" className="group flex items-baseline gap-3">
            <span className="font-serif text-[1.6rem] leading-none tracking-tightest text-ink-800 group-hover:text-accent transition-colors">
              {site.name}
            </span>
            <span className="hidden sm:inline text-[0.7rem] uppercase tracking-[0.2em] text-ink-400">
              · est. 2026
            </span>
          </Link>
          <nav className="flex items-center gap-7 text-[0.78rem] uppercase tracking-[0.18em]">
            <Link to="/topics" className="text-ink-500 hover:text-ink-800 transition-colors">
              Topics
            </Link>
            <Link to="/blog" className="text-ink-500 hover:text-ink-800 transition-colors">
              Archive
            </Link>
            <Link to="/about" className="text-ink-500 hover:text-ink-800 transition-colors">
              About
            </Link>
            {showAdmin && (
              <Link to="/admin" className="text-accent hover:text-accent-dark transition-colors">
                Admin
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-ink-100/70">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <div className="font-serif text-2xl text-ink-800 tracking-tightest">
                {site.name}
              </div>
              <p className="mt-1 text-sm text-ink-500 max-w-sm">{site.tagline}</p>
            </div>
            <div className="text-sm text-ink-500 sm:text-right space-y-1">
              <p>
                © {new Date().getFullYear()} · Written by {site.author}
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
