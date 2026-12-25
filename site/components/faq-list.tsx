export type FaqItem = { q: string; a: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-md font-medium text-[var(--text)] [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden
              className="mt-0.5 text-lg leading-none text-[var(--muted)] transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 pr-8 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
