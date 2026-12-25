import { Suspense } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="page-shell marketing-nav">
        <BrandLogo href="/" />
      </header>
      <main className="page-shell flex flex-1 items-center justify-center py-12">
        <Suspense fallback={<div className="text-[var(--muted)]">Loading…</div>}>
          <SignupForm />
        </Suspense>
      </main>
    </div>
  );
}
