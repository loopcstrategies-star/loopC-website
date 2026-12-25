import Link from "next/link";

type Variant = "primary" | "secondary" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#087bff]/40 motion-safe:active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--primary-dark)] text-white shadow-sm hover:bg-[#004fb3] hover:shadow-md",
  secondary:
    "border border-[var(--border)] bg-white text-[var(--text)] shadow-sm hover:border-slate-300 hover:bg-slate-50",
  "outline-dark": "border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10",
  ghost: "text-[var(--primary-dark)] hover:bg-blue-50",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3.5 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
}) {
  const classes = buttonClass(variant, size, `group ${className}`);
  const content = (
    <>
      {children}
      {arrow ? (
        <span aria-hidden className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5">
          →
        </span>
      ) : null}
    </>
  );

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
