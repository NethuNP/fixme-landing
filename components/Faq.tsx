"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { IconPlus } from "@tabler/icons-react";
import { FAQ } from "@/lib/content";

/** Accordion with smooth open/close; one answer open at a time. Closed answers stay in the DOM for SEO. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="faq-list">
      {FAQ.map(({ q, a }, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={q} className={`faq-item${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {q}
              <motion.span className="faq-icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 24 }}>
                <IconPlus size={16} aria-hidden="true" />
              </motion.span>
            </button>
            {/* Answers stay in the page when closed, so search engines (and the FAQPage data) see them */}
            <motion.div
              id={id}
              role="region"
              aria-hidden={!isOpen}
              inert={!isOpen}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <p className="faq-a">{a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
