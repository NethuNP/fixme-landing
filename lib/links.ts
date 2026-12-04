/**
 * Links into the FixMe app. The landing page is a separate site, so every
 * action (chat, request form, tracking, sign-ins) lives at NEXT_PUBLIC_APP_URL.
 */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://fixmeweb.com").replace(/\/$/, "");

export const LINKS = {
  chat: `${APP_URL}/retail`,
  request: `${APP_URL}/request`,
  /** The request page's "Already sent a request?" form: job number + mobile. */
  track: `${APP_URL}/request`,
  business: `${APP_URL}/business`,
  staff: `${APP_URL}/login`,
} as const;
