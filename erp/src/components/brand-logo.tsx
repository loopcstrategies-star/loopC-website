import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  href: string;
  /** `dark` = white "Loop" for dark surfaces (admin sidebar); `light` = navy "Loop" for light surfaces */
  background?: "light" | "dark";
  /** Small product label shown next to the logo, e.g. "Admin" or "Account" */
  label?: string;
  className?: string;
};

export function BrandLogo({ href, background = "light", label, className = "" }: BrandLogoProps) {
  const isDark = background === "dark";
  const content = (
    <>
      <Image
        src={isDark ? "/brand/loopc-logo-dark-bg.png" : "/brand/loopc-logo-light-bg.png"}
        alt="LoopC"
        width={960}
        height={291}
        priority
        className="h-7 w-auto"
      />
      {label ? (
        <span
          className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
            isDark ? "bg-white/10 text-slate-300" : "bg-[var(--surface-2)] text-[var(--muted)]"
          }`}
        >
          {label}
        </span>
      ) : null}
    </>
  );
  const classes = `inline-flex items-center gap-2 transition hover:opacity-90 ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes} aria-label="LoopC home">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label="LoopC home">
      {content}
    </Link>
  );
}
