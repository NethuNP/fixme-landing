"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import {
  IconAlertCircle, IconArrowLeft, IconArrowRight, IconBuilding, IconCheck, IconEye, IconEyeOff, IconLoader2, IconLock, IconLogin2, IconMail, IconPhone, IconUser,
} from "@tabler/icons-react";
import {
  EMPTY_SIGNUP, FIELDS, SITE_COUNTS, submitBusinessSignup, validateAll, validateField, type SignupData, type SignupErrors,
} from "@/lib/signup";
import { LINKS } from "@/lib/links";

const EASE = [0.22, 0.61, 0.36, 1] as const;

export function SignupForm() {
  const [data, setData] = useState<SignupData>(EMPTY_SIGNUP);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof SignupData, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [cardRef, animateCard] = useAnimate();
  const formRef = useRef<HTMLFormElement>(null);

  function set<K extends keyof SignupData>(key: K, value: SignupData[K]) {
    const next = { ...data, [key]: value };
    setData(next);
    // Once a field has shown an error, re-check it as it's fixed
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateField(key, next) }));
  }
  function blur(key: keyof SignupData) {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateField(key, data) }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateAll(data);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELDS.map((k) => [k, true])));
    const first = FIELDS.find((k) => errs[k]);
    if (first) {
      animateCard(cardRef.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.45 });
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    setFormError("");
    const website = formRef.current?.querySelector<HTMLInputElement>('[name="website"]')?.value ?? "";
    const res = await submitBusinessSignup(data, website);
    setSending(false);
    if (res.ok) setDone(true);
    else setFormError(res.error);
  }

  return (
    <motion.div
      className="auth-card-wrap"
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="auth-card" ref={cardRef}>
        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <Success key="done" data={data} />
          ) : (
            <motion.div key="form" exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <div className="auth-head">
                <span className="auth-mark" aria-hidden="true">
                  <img src="/logo-mark.png" alt="" width={26} height={28} />
                </span>
                <h1>Create your business account</h1>
                <p>Create your FixMe account. We&apos;ll then set up your organisation&apos;s sites and team.</p>
              </div>

              <form ref={formRef} onSubmit={onSubmit} noValidate className="auth-form">
                <Field label="Organisation" error={errors.organisation} icon={<IconBuilding size={18} />}>
                  {(p) => (
                    <input {...p} name="organisation" autoComplete="organization" placeholder="Acme Retail (Pvt) Ltd"
                      value={data.organisation} onChange={(e) => set("organisation", e.target.value)} onBlur={() => blur("organisation")} />
                  )}
                </Field>
                <Field label="Your name" error={errors.name} icon={<IconUser size={18} />}>
                  {(p) => (
                    <input {...p} name="name" autoComplete="name" placeholder="Full name"
                      value={data.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} />
                  )}
                </Field>
                <div className="field-row">
                  <Field label="Work email" error={errors.email} icon={<IconMail size={18} />}>
                    {(p) => (
                      <input {...p} name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.lk"
                        value={data.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} />
                    )}
                  </Field>
                  <Field label="Mobile" error={errors.phone} icon={<IconPhone size={18} />}>
                    {(p) => (
                      <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567"
                        value={data.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} />
                    )}
                  </Field>
                </div>

                {/* Honeypot: hidden from people, filled in by bots */}
                <input type="text" name="website" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" />

                <Field label="Password" error={errors.password} icon={<IconLock size={18} />} hint="At least 8 characters, with a number.">
                  {(p) => (
                    <>
                      <input {...p} name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a password"
                        value={data.password} onChange={(e) => set("password", e.target.value)} onBlur={() => blur("password")} />
                      <button type="button" className="field-reveal" onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                        {showPassword ? <IconEyeOff size={18} aria-hidden="true" /> : <IconEye size={18} aria-hidden="true" />}
                      </button>
                    </>
                  )}
                </Field>

                <Sites value={data.sites} error={errors.sites} onChange={(v) => set("sites", v)} />

                <label className={`consent${errors.consent ? " has-error" : ""}`}>
                  <input
                    type="checkbox" name="consent" checked={data.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined}
                  />
                  <span className="consent-box" aria-hidden="true"><IconCheck size={14} /></span>
                  <span>FixMe may contact me to set up my organisation&apos;s account.</span>
                </label>
                <AnimatePresence>{errors.consent && <FieldError id="consent-error">{errors.consent}</FieldError>}</AnimatePresence>

                <AnimatePresence>
                  {formError && (
                    <motion.p className="form-error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <IconAlertCircle size={18} aria-hidden="true" /> {formError}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button type="submit" className="btn btn-primary btn-lg btn-shine auth-submit" disabled={sending}>
                  {sending ? (
                    <><IconLoader2 size={18} aria-hidden="true" className="spin" /> Creating account…</>
                  ) : (
                    <>Sign up <IconArrowRight size={18} aria-hidden="true" className="arrow" /></>
                  )}
                </button>
              </form>

              <p className="auth-switch">
                Already have an account? <a href={LINKS.staff} className="inline-link">Sign in</a>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ── Pieces ──────────────────────────────────────── */

type InputProps = { id: string; className: string; "aria-invalid": boolean; "aria-describedby"?: string };

function Field({ label, error, icon, hint, children }: { label: string; error?: string; icon?: ReactNode; hint?: string; children: (p: InputProps) => ReactNode }) {
  const id = useId();
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className={`field-control${icon ? " has-icon" : ""}`}>
        {icon && <span className="field-icon" aria-hidden="true">{icon}</span>}
        {children({ id, className: "input", "aria-invalid": !!error, "aria-describedby": error ? errId : hint ? hintId : undefined })}
      </div>
      {hint && !error && <span id={hintId} className="field-hint">{hint}</span>}
      <AnimatePresence>{error && <FieldError id={errId}>{error}</FieldError>}</AnimatePresence>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <motion.span
      id={id} className="field-error" role="alert"
      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}
    >
      <IconAlertCircle size={14} aria-hidden="true" /> {children}
    </motion.span>
  );
}

/** Segmented control for the number of sites; the green highlight glides between options. */
function Sites({ value, error, onChange }: { value: string; error?: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <fieldset className={`field${error ? " has-error" : ""}`} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="field-label">Number of sites</legend>
      <div className="segmented">
        {SITE_COUNTS.map((o) => (
          <label key={o} className={`segment${value === o ? " is-selected" : ""}`}>
            <input type="radio" name="sites" value={o} checked={value === o} onChange={() => onChange(o)} aria-invalid={!!error} />
            {value === o && <motion.span layoutId="sites-pill" className="segment-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="segment-text">{o}</span>
          </label>
        ))}
      </div>
      <AnimatePresence>{error && <FieldError id={`${id}-error`}>{error}</FieldError>}</AnimatePresence>
    </fieldset>
  );
}

function Success({ data }: { data: SignupData }) {
  const first = data.name.trim().split(/\s+/)[0];
  return (
    <motion.div className="auth-success" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} aria-live="polite">
      <div className="success-badge" aria-hidden="true">
        <motion.span className="success-ring" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} />
        <svg viewBox="0 0 52 52" width="52" height="52">
          <motion.path d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.5, ease: EASE }} />
        </svg>
      </div>
      <h1>Your account is ready{first ? `, ${first}` : ""}!</h1>
      <p>
        Sign in to FixMe with <strong>{data.email.trim().toLowerCase()}</strong> and your password. We&apos;ll call you on{" "}
        <strong>{data.phone.trim()}</strong> to set up <strong>{data.organisation.trim()}</strong>.
      </p>
      <a href={LINKS.staff} className="btn btn-primary btn-lg auth-submit">
        <IconLogin2 size={18} aria-hidden="true" /> Sign in to FixMe
      </a>
      <a href="/" className="auth-switch inline-link">
        <IconArrowLeft size={14} aria-hidden="true" /> Back to home
      </a>
    </motion.div>
  );
}
