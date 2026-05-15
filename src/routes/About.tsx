import { Link } from "react-router-dom";
import { categories, site } from "@/lib/site.config";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function About() {
  useDocumentTitle("About");

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="border-b border-ink-200/60 pb-8 mb-10">
        <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent mb-5">
          About
        </p>
        <h2 className="font-serif text-5xl sm:text-6xl text-ink-800 leading-[0.95] tracking-tightest">
          A notebook,<br />
          <span className="italic font-light text-ink-400">left open.</span>
        </h2>
      </header>

      <div className="prose prose-stone prose-lg max-w-none post-body">
        <p>
          {site.name} is a personal notebook by {site.author}. It lives at the
          intersection of a few things I think about a lot — money, meaning,
          and the companies and tools I'm building or backing.
        </p>
        <p>
          I write here for myself first. If something I share is useful to you,
          that's a bonus.
        </p>
      </div>

      <section className="mt-16">
        <h3 className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-ink-500 mb-8">
          What you'll find
        </h3>
        <div className="divide-y divide-ink-200/60">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className="grid sm:grid-cols-12 gap-4 py-5 group items-baseline"
            >
              <span
                className="sm:col-span-2 text-[0.7rem] uppercase tracking-[0.22em] tabular"
                style={{ color: c.color }}
              >
                №&nbsp;{String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="sm:col-span-3 font-serif text-xl tracking-tightest group-hover:translate-x-1 transition-transform"
                style={{ color: c.color }}
              >
                {c.name}
              </span>
              <span className="sm:col-span-7 text-ink-500 leading-relaxed">
                {c.blurb}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 pt-8 border-t border-ink-200/60">
        <h3 className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-ink-500 mb-4">
          Get in touch
        </h3>
        <p className="text-ink-600">
          You can reach me at{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-accent hover:text-accent-dark underline underline-offset-4 decoration-accent/40"
          >
            {site.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
