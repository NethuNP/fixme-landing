/**
 * FixMe for business sign-up. It creates a Visitor account on the FixMe
 * platform (sign in on the FixMe app's /login); the FixMe team then sets up the
 * organisation, its sites and users.
 */

export const SITE_COUNTS = ["1", "2–5", "6–20", "21–50", "50+"] as const;

export type SignupData = {
  organisation: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  sites: string;
  consent: boolean;
};

export const EMPTY_SIGNUP: SignupData = { organisation: "", name: "", email: "", phone: "", password: "", sites: "", consent: false };

export const FIELDS: (keyof SignupData)[] = ["organisation", "name", "email", "phone", "password", "sites", "consent"];

export type SignupErrors = Partial<Record<keyof SignupData, string>>;

/**
 * Sri Lankan mobiles only, as in the FixMe app: 07X XXXXXXX or +94 7X XXXXXXX,
 * spaces and dashes allowed. Returns +947XXXXXXXX, or null if it isn't one.
 */
export function normalizeSriLankaMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-()]/g, "");
  let m = digits.match(/^0(7\d{8})$/);
  if (m) return `+94${m[1]}`;
  m = digits.match(/^\+?94(7\d{8})$/);
  if (m) return `+94${m[1]}`;
  return null;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(key: keyof SignupData, d: SignupData): string | undefined {
  switch (key) {
    case "organisation":
      return d.organisation.trim().length < 2 ? "Enter your organisation's name." : undefined;
    case "name":
      return d.name.trim().length < 2 ? "Enter your name." : undefined;
    case "email":
      return EMAIL.test(d.email.trim()) ? undefined : "Enter a valid work email.";
    case "phone":
      return normalizeSriLankaMobile(d.phone) ? undefined : "Enter a Sri Lankan mobile, like 077 123 4567.";
    case "password":
      // Same rules as the FixMe API (BusinessSignupSchema)
      if (d.password.length < 8) return "Use at least 8 characters for your password.";
      if (!/[A-Za-z]/.test(d.password) || !/\d/.test(d.password)) return "Use letters and at least one number in your password.";
      return undefined;
    case "sites":
      return d.sites ? undefined : "Choose how many sites you have.";
    case "consent":
      return d.consent ? undefined : "Please agree so we can contact you.";
  }
}

export function validateAll(d: SignupData): SignupErrors {
  const errors: SignupErrors = {};
  for (const key of FIELDS) {
    const e = validateField(key, d);
    if (e) errors[key] = e;
  }
  return errors;
}

/** The FixMe API, e.g. https://api.example.com/api/v1. Baked in at build time. */
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

type ApiError = { error?: { code?: string; message?: string; details?: { message?: string }[] } };

/**
 * Sends the sign-up to the FixMe platform (POST /public/business-signups),
 * which saves it and notifies the FixMe admins. `website` is a honeypot that
 * people never see.
 */
export async function submitBusinessSignup(
  d: SignupData,
  website = "",
): Promise<{ ok: true } | { ok: false; error: string }> {
  const payload = {
    organisation: d.organisation.trim(),
    name: d.name.trim(),
    email: d.email.trim().toLowerCase(),
    phone: normalizeSriLankaMobile(d.phone),
    password: d.password,
    sites: d.sites,
    website,
  };

  if (!API_URL) {
    // Local preview without an API: pretend it worked so the form can be tried out.
    if (process.env.NODE_ENV !== "production") {
      await new Promise((r) => setTimeout(r, 900));
      console.info("[signup] NEXT_PUBLIC_API_URL is not set — nothing was sent:", { ...payload, password: "•••" });
      return { ok: true };
    }
    return { ok: false, error: "Sign-up isn't available right now. Please try again later." };
  }

  try {
    const res = await fetch(`${API_URL}/public/business-signups`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => ({}))) as ApiError;
    if (res.status === 429) {
      return { ok: false, error: body.error?.message || "Too many attempts. Please try again later." };
    }
    if (res.status === 400 || res.status === 409) {
      const first = body.error?.message || body.error?.details?.[0]?.message;
      return { ok: false, error: first || "Please check the form and try again." };
    }
    return { ok: false, error: "Something went wrong on our side. Please try again in a moment." };
  } catch {
    return { ok: false, error: "We couldn't reach FixMe. Check your connection and try again." };
  }
}
