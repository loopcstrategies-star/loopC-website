import { Suspense } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="page-shell marketing-nav">
        <BrandLogo href="/" />
      </header>
      <main className="page-shell flex flex-1 items-center justify-center py-12">
        <Suspense fallback={<div className="text-[var(--muted)]">Loading…</div>}>
          <LoginForm />
        </Suspense>
      </main>
    </div>
  );
}
