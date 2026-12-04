"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { IconArrowRight, IconCheck, IconDeviceMobile, IconMessageCircle, IconShieldCheck } from "@tabler/icons-react";
import { MagneticLink } from "@/components/motion";
import { LINKS } from "@/lib/links";

const JOB_STEPS = [
  { label: "Request received", meta: "Mon 9:12 am" },
  { label: "Site visit", meta: "Tue 10:00 am" },
  { label: "Quotation accepted", meta: "Rs 18,500" },
  { label: "Work in progress", meta: "Today" },
  { label: "Finished", meta: "Paid" },
];

const EASE = [0.22, 0.61, 0.36, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  show: (i: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE } }),
};

export function Hero() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(3);

  // Play the job through its stages on a loop: 1 → 5, pause, restart
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStage((s) => (s >= JOB_STEPS.length ? 1 : s + 1)), 1700);
    return () => clearInterval(t);
  }, [reduce]);

  // 3D tilt of the card toward the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 150, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  const done = stage >= JOB_STEPS.length;

  return (
    <section className="hero">
      <div className="aurora" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="eyebrow" variants={rise} initial="hidden" animate="show" custom={0}>
            <span className="eyebrow-dot" aria-hidden="true" /> Homes, offices &amp; factories across Sri Lanka
          </motion.span>

          <motion.h1 variants={rise} initial="hidden" animate="show" custom={1}>
            Building Maintenance and Repairs, <span className="gradient-text">Managed from Request to Invoice</span>
          </motion.h1>

          <motion.p className="lead" variants={rise} initial="hidden" animate="show" custom={2}>
            Plumbing, electrical, roofing, painting and civil repairs. Request online, get an itemised quote after a site
            inspection, and track your job from start to finish.
          </motion.p>

          <motion.div className="hero-ctas" variants={rise} initial="hidden" animate="show" custom={3}>
            <MagneticLink href={LINKS.chat} className="btn btn-primary btn-lg btn-shine">
              <IconMessageCircle size={19} aria-hidden="true" /> Chat with FixMe
            </MagneticLink>
            <MagneticLink href={LINKS.request} className="btn btn-ghost btn-lg">
              Request a Service <IconArrowRight size={18} aria-hidden="true" className="arrow" />
            </MagneticLink>
          </motion.div>

          <motion.ul className="hero-ticks" variants={rise} initial="hidden" animate="show" custom={4}>
            <li><IconCheck size={16} aria-hidden="true" /> No account needed</li>
            <li><IconCheck size={16} aria-hidden="true" /> Itemised quotations</li>
            <li><IconCheck size={16} aria-hidden="true" /> English, සිංහල, தமிழ்</li>
          </motion.ul>
        </div>

        {/* Illustrative job card: what a customer sees as their job moves */}
        <motion.div
          className="hero-visual"
          aria-hidden="true"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <motion.div className="tilt" style={{ rotateX: rotX, rotateY: rotY }}>
            <div className="job-card">
              <div className="job-card-glow" />
              <div className="job-card-head">
                <div>
                  <span className="job-code">JOB-142</span>
                  <p className="job-title">Kitchen tap leaking</p>
                  <p className="job-meta">Plumbing · Nugegoda</p>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={done ? "done" : "progress"}
                    className={`job-badge${done ? " is-done" : ""}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {done ? "Completed" : "In progress"}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="job-progress">
                <motion.span
                  className="job-progress-fill"
                  animate={{ width: `${(Math.min(stage, JOB_STEPS.length) / JOB_STEPS.length) * 100}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>

              <ol className="job-steps">
                {JOB_STEPS.map((s, i) => {
                  const state = i < stage - 1 || done ? "done" : i === stage - 1 ? "current" : "";
                  return (
                    <li key={s.label} className={state}>
                      <span className="step-dot">
                        <AnimatePresence>
                          {state === "done" && (
                            <motion.span
                              initial={{ scale: 0, rotate: -45 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0 }}
                              transition={{ type: "spring", stiffness: 500, damping: 22 }}
                              style={{ display: "inline-flex" }}
                            >
                              <IconCheck size={13} />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      {s.label}
                      <em>{s.meta}</em>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="float-chip chip-a">
              <span className="chip-icon"><IconDeviceMobile size={17} /></span>
              <span>SMS: Your site visit is booked for Tue 10:00 am</span>
            </div>
            <div className="float-chip chip-b">
              <span className="chip-icon"><IconShieldCheck size={17} /></span>
              <span>Quotation approved before work starts</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
