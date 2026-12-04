import { IconArrowRight, IconBuildingSkyscraper, IconCalendarEvent, IconMessageCircle } from "@tabler/icons-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { Faq } from "@/components/Faq";
import { ScrollText } from "@/components/ScrollText";
import { FadeIn, MagneticLink, MotionProvider, ScrollProgress, SpotlightCard } from "@/components/motion";
import { BUSINESS_HEAD, BUSINESS_HOW, BUSINESS_WHY, FAQ, INTRO, SERVICES, WHY } from "@/lib/content";
import { LINKS } from "@/lib/links";

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Home() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <SiteHeader />

      <main id="top">
        <Hero />

        {/* ── Service ticker ─────────────────────────────── */}
        <section className="marquee" aria-label="Services at a glance">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee-group" aria-hidden={copy === 1}>
                {SERVICES.map(({ icon: Icon, name }) => (
                  <li key={name}>
                    <Icon size={20} aria-hidden="true" /> {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ── What is FixMe ──────────────────────────────── */}
        <section className="section intro">
          <div className="container intro-wrap">
            <FadeIn>
              <span className="section-kicker">What is FixMe?</span>
            </FadeIn>
            <ScrollText
              className="intro-statement"
              text={INTRO}
            />
          </div>
        </section>

        <ServicesCarousel />

        <HowItWorks />

        {/* ── Why FixMe ──────────────────────────────────── */}
        <section className="section why">
          <div className="container why-grid">
            <FadeIn className="why-copy">
              <span className="section-kicker">Why FixMe</span>
              <h2>
                Building work you can <span className="gradient-text">actually keep track of.</span>
              </h2>
              <p>
                FixMe isn&apos;t a directory of strangers. One team does the work and runs every job on the same
                system, so nothing is forgotten between the site visit and the final coat of paint.
              </p>
              <MagneticLink href={LINKS.chat} className="btn btn-primary btn-shine">
                Start a chat <IconArrowRight size={17} aria-hidden="true" className="arrow" />
              </MagneticLink>
            </FadeIn>
            <div className="why-cards">
              {WHY.map(({ icon: Icon, title, text }, i) => (
                <FadeIn key={title} delay={i * 0.1}>
                  <SpotlightCard className="why-card">
                    <span className="why-icon"><Icon size={22} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── For business ───────────────────────────────── */}
        <section id="business" className="section business">
          <div className="container">
            <FadeIn y={40}>
              <div className="business-border">
                <div className="business-panel">
                  <div className="business-noise" aria-hidden="true" />
                  <div className="business-head">
                    <span className="section-kicker on-dark">
                      <IconBuildingSkyscraper size={15} aria-hidden="true" /> {BUSINESS_HEAD.kicker}
                    </span>
                    <h2>{BUSINESS_HEAD.title}</h2>
                    <p>{BUSINESS_HEAD.intro}</p>
                    <div className="business-ctas">
                      <MagneticLink href="/signup" className="btn btn-light btn-shine">
                        <IconCalendarEvent size={17} aria-hidden="true" /> {BUSINESS_HEAD.ctaPrimary}
                        <IconArrowRight size={17} aria-hidden="true" className="arrow" />
                      </MagneticLink>
                      <MagneticLink href={LINKS.chat} className="btn btn-outline-light">
                        {BUSINESS_HEAD.ctaSecondary} <IconArrowRight size={17} aria-hidden="true" className="arrow" />
                      </MagneticLink>
                    </div>
                  </div>

                  <div className="business-lists">
                    {[
                      { title: BUSINESS_HEAD.howTitle, items: BUSINESS_HOW },
                      { title: BUSINESS_HEAD.whyTitle, items: BUSINESS_WHY },
                    ].map((group, g) => (
                      <div key={group.title}>
                        <h3 className="section-kicker on-dark">{group.title}</h3>
                        <ul className="business-grid">
                          {group.items.map(({ icon: Icon, title, text }, i) => (
                            <FadeIn as="li" key={title} delay={0.15 + (g * 5 + i) * 0.06} y={20}>
                              <SpotlightCard className="business-card">
                                <span className="business-icon"><Icon size={20} aria-hidden="true" /></span>
                                <h4>{title}</h4>
                                <p>{text}</p>
                              </SpotlightCard>
                            </FadeIn>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────── */}
        <section id="faq" className="section faq">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c") }}
          />
          <div className="container faq-grid">
            <FadeIn>
              <span className="section-kicker">FAQ</span>
              <h2>Questions, answered.</h2>
              <p className="muted">
                Already sent a request?{" "}
                <a href={LINKS.track} className="inline-link">Track your job</a> with your job number and mobile.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Faq />
            </FadeIn>
          </div>
        </section>

        {/* ── Final CTA ──────────────────────────────────── */}
        <section className="section cta">
          <div className="container">
            <FadeIn y={40}>
              <div className="cta-panel">
                <div className="cta-rings" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <h2>Something needs fixing?</h2>
                <p>Tell FixMe in a minute. We&apos;ll take it from there.</p>
                <div className="hero-ctas center">
                  <MagneticLink href={LINKS.chat} className="btn btn-light btn-lg">
                    <IconMessageCircle size={19} aria-hidden="true" /> Chat with FixMe
                  </MagneticLink>
                  <MagneticLink href={LINKS.request} className="btn btn-outline-light btn-lg">
                    Request a Service <IconArrowRight size={18} aria-hidden="true" className="arrow" />
                  </MagneticLink>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <SiteFooter />
    </MotionProvider>
  );
}
