import { LINKS } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-wordmark" aria-hidden="true">FixMe</div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" className="brand" aria-label="FixMe home">
            <span className="brand-mark"><img src="/logo-mark.png" alt="" width={22} height={24} /></span>
            <span className="brand-name">FixMe</span>
          </a>
          <p>Building maintenance and repairs in Sri Lanka, managed from request to invoice.</p>
        </div>
        <nav className="footer-col" aria-label="Customers">
          <h4>Customers</h4>
          <a href={LINKS.chat}>Chat with FixMe</a>
          <a href={LINKS.request}>Request a job</a>
          <a href={LINKS.track}>Track a job</a>
        </nav>
        <nav className="footer-col" aria-label="Explore">
          <h4>Explore</h4>
          <a href="/#services">Services</a>
          <a href="/#how-it-works">How it works</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <nav className="footer-col" aria-label="Business">
          <h4>Business</h4>
          <a href="/signup">Sign up your organisation</a>
          <a href={LINKS.business}>Business sign in</a>
          <a href={LINKS.staff}>Staff sign in</a>
        </nav>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} FixMe. All rights reserved.</span>
      </div>
    </footer>
  );
}
