"use client";

import { useMemo, useState } from "react";
import { FaqList } from "@/components/faq-list";
import type { FaqCategory } from "@/lib/faqs";

export function FaqSearch({ categories }: { categories: FaqCategory[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return categories;
    return categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(term)),
      }))
      .filter((category) => category.items.length > 0);
  }, [categories, query]);

  const resultCount = filtered.reduce((total, category) => total + category.items.length, 0);

  return (
    <div>
      <label htmlFor="faq-search" className="block text-sm font-medium text-[var(--text)]">
        Search questions
      </label>
      <input
        id="faq-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="e.g. jewellery, pricing, support"
        className="mt-2 w-full max-w-xl rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[#087bff]/25"
      />
      <p className="sr-only" aria-live="polite">
        {query ? `${resultCount} matching questions` : ""}
      </p>
      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--muted)]">
          No questions match &ldquo;{query}&rdquo;. Try another word or{" "}
          <a href="/contact" className="font-medium text-[var(--primary-dark)] underline">
            ask us directly
          </a>
          .
        </p>
      ) : (
        <div className="mt-10 space-y-12">
          {filtered.map((category) => (
            <section key={category.id} aria-labelledby={`faq-${category.id}`}>
              <h2 id={`faq-${category.id}`} className="type-h3 text-[var(--text)]">
                {category.title}
              </h2>
              <div className="mt-4">
                <FaqList items={category.items} />
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
