import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import logoDarkBg from "@/public/brand/loopc-logo-dark-bg.png";
import logoLightBg from "@/public/brand/loopc-logo-light-bg.png";

type LogoProps = {
  className?: string;
  /** `footer` = white "Loop" for dark backgrounds (header, mobile menu, footer) */
  variant?: "default" | "footer";
};

export function Logo({ className = "", variant = "default" }: LogoProps) {
  const src = variant === "footer" ? logoDarkBg : logoLightBg;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      title={siteConfig.name}
      className={`inline-flex items-center py-1 transition hover:opacity-90 ${className}`}
    >
      <Image
        src={src}
        alt={siteConfig.name}
        priority
        sizes="132px"
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}
