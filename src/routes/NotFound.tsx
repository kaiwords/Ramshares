import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function NotFound() {
  useDocumentTitle("Not found");
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent inline-flex">
        404
      </p>
      <h2 className="font-serif text-5xl sm:text-6xl text-ink-800 mt-6 leading-[0.95] tracking-tightest">
        That page<br />
        <span className="italic font-light text-ink-400">doesn't exist.</span>
      </h2>
      <p className="mt-6 text-ink-500">
        It may have been moved, or perhaps it never did.
      </p>
      <Link
        to="/"
        className="inline-block mt-8 text-[0.7rem] uppercase tracking-[0.22em] text-accent hover:text-accent-dark"
      >
        ← Back home
      </Link>
    </div>
  );
}
