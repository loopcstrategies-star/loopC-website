import { Container } from "@/components/ui/container";

type Tone = "white" | "light" | "dark";

const tones: Record<Tone, string> = {
  white: "bg-white",
  light: "bg-[var(--background)]",
  dark: "on-dark bg-[var(--dark)] text-white",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
  containerClassName = "",
  labelledBy,
}: {
  children: React.ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative py-20 sm:py-24 ${tones[tone]} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.14em] ${
        light ? "text-[#5cc8ff]" : "text-[var(--primary-dark)]"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
  id,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
  id?: string;
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={`type-h2 mt-3 ${light ? "text-white" : "text-[var(--text)]"}`}>
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${center ? "mx-auto" : ""} max-w-2xl ${
            light ? "text-slate-300" : "text-[var(--muted)]"
          }`}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export function IllustrationNote({ light = false, children }: { light?: boolean; children?: React.ReactNode }) {
  return (
    <p className={`mt-3 text-xs ${light ? "text-slate-400" : "text-[var(--muted)]"}`}>
      {children ?? "Illustrative preview with sample data — not a screenshot of a customer account."}
    </p>
  );
}
