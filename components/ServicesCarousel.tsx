"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowLeft, IconArrowRight, IconArrowUpRight, IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { FadeIn, MagneticLink } from "@/components/motion";
import { SERVICES, SERVICES_HEAD } from "@/lib/content";
import { LINKS } from "@/lib/links";

const SLIDES = SERVICES;
const N = SLIDES.length;
const AUTOPLAY_MS = 4200;

/** Shortest signed distance from the active slide, so the ring loops both ways (-4 … 3 for 8 slides). */
function offsetOf(i: number, active: number) {
  let d = (i - active) % N;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

/**
 * Services as a 3D coverflow: the active card faces you, neighbours turn away
 * into depth. Loops endlessly, turns on its own (paused on hover/focus, off
 * with reduced motion), and works with arrows, keys, swipe/drag, dots and
 * clicking a side card.
 */
export function ServicesCarousel() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number) => setActive(((i % N) + N) % N), []);
  const next = useCallback(() => setActive((a) => (a + 1) % N), []);
  const prev = useCallback(() => setActive((a) => (a - 1 + N) % N), []);

  // Phone layout: tighter spacing so neighbours still peek in
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Only autoplay while the carousel is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = playing && !reduce && !hovering && !focused && visible;
  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [autoplay, active, next]);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  }

  // Swipe / drag: a flick of 45px or more turns the ring one step (two for a long drag)
  const drag = useRef({ down: false, x: 0, moved: false });
  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { down: true, x: e.clientX, moved: false };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (drag.current.down && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
  }
  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) < 45) return;
    const steps = Math.abs(dx) > 260 ? 2 : 1;
    go(active + (dx < 0 ? steps : -steps));
  }

  // A side card comes to the front; only the front card opens the request form
  function onCardClick(e: MouseEvent<HTMLAnchorElement>, i: number) {
    if (drag.current.moved) {
      e.preventDefault();
      drag.current.moved = false;
      return;
    }
    if (i !== active) {
      e.preventDefault();
      go(i);
    }
  }

  const spacing = narrow ? 62 : 58; // % of card width between neighbours

  return (
    <section id="services" className="section services services-3d">
      <div className="container carousel-head">
        <FadeIn className="carousel-intro">
          <span className="section-kicker">Services</span>
          <h2>
            {SERVICES_HEAD.title} <span className="gradient-text">{SERVICES_HEAD.titleAccent}</span>
          </h2>
          <p>{SERVICES_HEAD.intro}</p>
        </FadeIn>
        <FadeIn className="carousel-controls" delay={0.1}>
          <span className="carousel-count" aria-live="polite">
            <strong>{String(active + 1).padStart(2, "0")}</strong>
            <span> / {String(N).padStart(2, "0")}</span>
          </span>
          {!reduce && (
            <button
              type="button"
              className="carousel-btn carousel-btn-sm"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause auto-rotate" : "Play auto-rotate"}
              title={playing ? "Pause" : "Play"}
            >
              {playing ? <IconPlayerPause size={17} aria-hidden="true" /> : <IconPlayerPlay size={17} aria-hidden="true" />}
            </button>
          )}
          <button type="button" className="carousel-btn" onClick={prev} aria-label="Previous service">
            <IconArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="carousel-btn" onClick={next} aria-label="Next service">
            <IconArrowRight size={20} aria-hidden="true" />
          </button>
        </FadeIn>
      </div>

      <FadeIn y={50}>
        <div
          ref={stageRef}
          className="cf-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="FixMe services"
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current.down = false)}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
        >
          <div className="cf-floor" aria-hidden="true" />
          {SLIDES.map(({ icon: Icon, name, text }, i) => {
            const o = offsetOf(i, active);
            const a = Math.abs(o);
            const isActive = o === 0;
            const featured = i === 0;
            return (
              <motion.div
                key={name}
                className={`cf-slide${isActive ? " is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${N}: ${name}`}
                aria-hidden={a > 2}
                initial={false}
                animate={{
                  x: `${o * spacing}%`,
                  z: -a * 170,
                  rotateY: o === 0 ? 0 : o > 0 ? -Math.min(a, 2) * 24 : Math.min(a, 2) * 24,
                  scale: 1 - Math.min(a, 3) * 0.06,
                  opacity: a > 3 ? 0 : 1 - Math.max(0, a - 1) * 0.28,
                }}
                transition={{ type: "spring", stiffness: 170, damping: 24, mass: 0.9 }}
                style={{ zIndex: 20 - a, pointerEvents: a > 3 ? "none" : "auto" }}
              >
                <a
                  href={LINKS.request}
                  className={`cf-card${featured ? " cf-featured" : ""}`}
                  onClick={(e) => onCardClick(e, i)}
                  tabIndex={isActive ? 0 : -1}
                  draggable={false}
                >
                  {featured ? (
                    <div className="feature-orbit" aria-hidden="true">
                      {SLIDES.slice(1, 7).map(({ icon: OIcon, name: oname }, k) => (
                        <span key={oname} className="orbit-icon" style={{ ["--i" as string]: k }}>
                          <OIcon size={18} />
                        </span>
                      ))}
                      <span className="orbit-center"><Icon size={30} /></span>
                    </div>
                  ) : (
                    <div className="slide-visual" style={{ ["--hue" as string]: 140 + ((i * 13) % 52) }} aria-hidden="true">
                      <span className="slide-rings"><span /><span /><span /></span>
                      <span className="slide-icon"><Icon size={34} /></span>
                      <span className="slide-index">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                  )}
                  <div className="slide-body">
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <span className="service-link">
                      Request {name.toLowerCase()}
                      <IconArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                  {/* Cards further back sit in shadow */}
                  <motion.span
                    className="cf-shade"
                    aria-hidden="true"
                    initial={false}
                    animate={{ opacity: Math.min(a, 3) * 0.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="cf-sheen" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </FadeIn>

      <div className="container cf-dots-row">
        <div className="cf-dots" role="tablist" aria-label="Choose a service">
          {SLIDES.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={name}
              className={`cf-dot${i === active ? " is-active" : ""}`}
              onClick={() => go(i)}
            >
              {i === active && autoplay && <span className="cf-dot-fill" style={{ animationDuration: `${AUTOPLAY_MS}ms` }} key={active} />}
            </button>
          ))}
        </div>
        <p className="carousel-hint">Swipe, drag or click a card to turn the carousel.</p>
        <MagneticLink href={LINKS.request} className="btn btn-primary btn-lg btn-shine services-cta">
          {SERVICES_HEAD.cta} <IconArrowRight size={18} aria-hidden="true" className="arrow" />
        </MagneticLink>
      </div>
    </section>
  );
}
