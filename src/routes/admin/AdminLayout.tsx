import { Link, Outlet } from "react-router-dom";
import { adminAvailable } from "@/lib/admin-client";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { NotFound } from "../NotFound";

export function AdminLayout() {
  useDocumentTitle("Admin");
  if (!adminAvailable()) return <NotFound />;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <header className="border-b border-ink-200/60 pb-6 mb-10 flex items-baseline justify-between gap-4">
        <div>
          <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent mb-3">
            Local studio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink-800 tracking-tightest leading-[0.95]">
            Admin
          </h1>
        </div>
        <nav className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.22em]">
          <Link to="/admin" className="text-ink-500 hover:text-accent transition-colors">
            All posts
          </Link>
          <Link
            to="/admin/new"
            className="text-paper bg-accent hover:bg-accent-dark px-3 py-2 transition-colors"
          >
            + New post
          </Link>
        </nav>
      </header>

      <Outlet />

      <p className="mt-16 pt-6 border-t border-ink-200/60 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400">
        Dev-only · changes write to{" "}
        <code className="normal-case tracking-normal text-ink-500">content/posts/</code>{" "}
        · commit & push to publish
      </p>
    </div>
  );
}
