"use client";

import { MotionConfig, motion, useMotionValue, useSpring, useScroll, type HTMLMotionProps } from "motion/react";
import { useRef, type ReactNode, type PointerEvent } from "react";

/** Honour the visitor's "reduce motion" setting everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const EASE = [0.22, 0.61, 0.36, 1] as const;

/** Fades, lifts and un-blurs its content when it scrolls into view. */
export function FadeIn({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Thin green bar at the top of the page showing how far you've read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** A link that leans a little toward the cursor. */
export function MagneticLink({ children, strength = 0.28, ...props }: HTMLMotionProps<"a"> & { strength?: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} whileTap={{ scale: 0.97 }} {...props}>
      {children}
    </motion.a>
  );
}

/** Card with a soft glow that follows the cursor (CSS vars --mx / --my). */
export function SpotlightCard({
  children,
  className = "",
  href,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  function onMove(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  const cls = `spotlight ${className}`;
  return href ? (
    <a href={href} className={cls} onPointerMove={onMove}>
      {children}
    </a>
  ) : (
    <div className={cls} onPointerMove={onMove}>
      {children}
    </div>
  );
}
