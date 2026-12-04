import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import { MotionProvider } from "@/components/motion";
import { SignupForm } from "@/components/SignupForm";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Sign up — FixMe for business",
  description: "Sign up your organisation for FixMe for business.",
  alternates: { canonical: "/signup" },
};

/** A focused page: just the sign-up form on the animated background. */
export default function SignupPage() {
  return (
    <MotionProvider>
      <div className="auth-page">
        <div className="auth-bg" aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
          <span className="blob b3" />
          <span className="auth-grid" />
        </div>

        <header className="auth-top">
          <a href="/" className="brand" aria-label="FixMe home">
            <span className="brand-mark"><img src="/logo-mark.png" alt="" width={22} height={24} /></span>
            <span className="brand-name">FixMe</span>
          </a>
          <div className="auth-top-actions">
            <a href="/" className="auth-back" aria-label="Back to home">
              <IconArrowLeft size={16} aria-hidden="true" /> Back to home
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main className="auth-main">
          <SignupForm />
        </main>
      </div>
    </MotionProvider>
  );
}
