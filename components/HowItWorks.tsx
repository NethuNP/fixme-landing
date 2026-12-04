"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { IconArrowRight } from "@tabler/icons-react";
import { FadeIn, MagneticLink } from "@/components/motion";
import { HOW_HEAD, STEPS } from "@/lib/content";
import { LINKS } from "@/lib/links";

/** The steps on a track that fills in as the section scrolls past. */
export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <section id="how-it-works" className="section how">
      <div className="container">
        <FadeIn className="section-head">
          <span className="section-kicker">How it works</span>
          <h2>
            {HOW_HEAD.title} <span className="gradient-text">{HOW_HEAD.titleAccent}</span>
          </h2>
          <p>{HOW_HEAD.intro}</p>
        </FadeIn>

        <ol className="steps" ref={ref}>
          <span className="steps-track" aria-hidden="true">
            <motion.span className="steps-track-fill" style={{ scaleX: fill }} />
          </span>
          <span className="steps-track steps-track-v" aria-hidden="true">
            <motion.span className="steps-track-fill" style={{ scaleY: fill }} />
          </span>
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <FadeIn as="li" key={title} className="step" delay={i * 0.12}>
              <span className="step-icon">
                <Icon size={22} aria-hidden="true" />
                <span className="step-ring" aria-hidden="true" />
              </span>
              <span className="step-num">Step {i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </FadeIn>
          ))}
        </ol>

        <FadeIn className="how-cta">
          <MagneticLink href={LINKS.request} className="btn btn-primary btn-lg btn-shine">
            {HOW_HEAD.cta} <IconArrowRight size={18} aria-hidden="true" className="arrow" />
          </MagneticLink>
        </FadeIn>
      </div>
    </section>
  );
}
