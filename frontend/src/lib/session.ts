import type { User } from "@/types";

/**
 * Browser-side session storage.
 *
 * Each tab owns its session (sessionStorage), so two tabs can be signed in as different students
 * and signing in or out in one tab never switches the account another tab is using.
 * A remembered sign-in is also copied to localStorage so new tabs and browser restarts start
 * signed in as the most recently remembered account.
 */

export interface StoredSession {
  token: string;
  user: User;
}

const TAB_KEY = "careersync.session";
const REMEMBERED_KEY = "careersync.remembered";
const EXPIRED_FLAG = "careersync.sessionExpired";
const CHANNEL = "careersync-auth";

function read(storage: Storage | undefined, key: string): StoredSession | null {
  try {
    const raw = storage?.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSession;
    return parsed?.token && parsed?.user?.id ? parsed : null;
  } catch {
    return null;
  }
}

function write(storage: Storage | undefined, key: string, value: StoredSession | null) {
  try {
    if (value) storage?.setItem(key, JSON.stringify(value));
    else storage?.removeItem(key);
  } catch {
    // Storage can be unavailable (private mode, blocked site data); the in-memory session still works
  }
}

const tabStore = () => (typeof window === "undefined" ? undefined : window.sessionStorage);
const sharedStore = () => (typeof window === "undefined" ? undefined : window.localStorage);

/** Seconds since epoch when the JWT expires, or null if it can't be read. */
export function tokenExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const exp = JSON.parse(atob(payload)).exp;
    return typeof exp === "number" ? exp : null;
  } catch {
    return null;
  }
}

export function isExpired(token: string): boolean {
  const exp = tokenExpiry(token);
  return exp !== null && exp * 1000 <= Date.now();
}

/** Moves sessions saved by older versions of the site (plain "token"/"user" keys) to the new format. */
function migrateLegacy() {
  const shared = sharedStore();
  try {
    const token = shared?.getItem("token");
    const user = shared?.getItem("user");
    if (token && user && !read(shared, REMEMBERED_KEY)) {
      write(shared, REMEMBERED_KEY, { token, user: JSON.parse(user) });
    }
    shared?.removeItem("token");
    shared?.removeItem("user");
  } catch {
    // ignore unreadable legacy data
  }
}

/** This tab's session; a fresh tab adopts the remembered account. Expired sessions are discarded. */
export function restoreSession(): StoredSession | null {
  migrateLegacy();
  let session = read(tabStore(), TAB_KEY);
  if (!session) {
    session = read(sharedStore(), REMEMBERED_KEY);
    if (session) write(tabStore(), TAB_KEY, session);
  }
  if (session && isExpired(session.token)) {
    clearSession(session);
    flagExpired();
    return null;
  }
  return session;
}

/** The token API calls from this tab should use. */
export function getTabToken(): string | null {
  return read(tabStore(), TAB_KEY)?.token ?? null;
}

export function saveSession(session: StoredSession, remember: boolean) {
  write(tabStore(), TAB_KEY, session);
  if (remember) {
    write(sharedStore(), REMEMBERED_KEY, session);
  } else if (read(sharedStore(), REMEMBERED_KEY)?.user.id === session.user.id) {
    // Signing in without "remember" replaces an older remembered copy of the same account
    write(sharedStore(), REMEMBERED_KEY, null);
  }
}

/** Refreshes the stored profile (e.g. after /me) without touching the token. */
export function updateSessionUser(user: User) {
  const tab = read(tabStore(), TAB_KEY);
  if (tab) write(tabStore(), TAB_KEY, { ...tab, user });
  const remembered = read(sharedStore(), REMEMBERED_KEY);
  if (remembered && remembered.token === tab?.token) write(sharedStore(), REMEMBERED_KEY, { ...remembered, user });
}

/** Ends this tab's session; the remembered copy goes too when it belongs to the same account. */
export function clearSession(session: StoredSession | null) {
  write(tabStore(), TAB_KEY, null);
  if (session && read(sharedStore(), REMEMBERED_KEY)?.user.id === session.user.id) {
    write(sharedStore(), REMEMBERED_KEY, null);
  }
}

export function flagExpired() {
  try {
    tabStore()?.setItem(EXPIRED_FLAG, "1");
  } catch {}
}

/** True once after a session expired, so the login page can explain why the student is there. */
export function consumeExpiredFlag(): boolean {
  try {
    const flagged = tabStore()?.getItem(EXPIRED_FLAG) === "1";
    tabStore()?.removeItem(EXPIRED_FLAG);
    return flagged;
  } catch {
    return false;
  }
}

type AuthBroadcast = { type: "logout"; userId: string };

/** Tells other tabs signed in as this account that it signed out. */
export function broadcastLogout(userId: string) {
  if (typeof BroadcastChannel === "undefined") return;
  const channel = new BroadcastChannel(CHANNEL);
  channel.postMessage({ type: "logout", userId } satisfies AuthBroadcast);
  channel.close();
}

export function onAuthBroadcast(handler: (msg: AuthBroadcast) => void): () => void {
  if (typeof BroadcastChannel === "undefined") return () => {};
  const channel = new BroadcastChannel(CHANNEL);
  channel.onmessage = (e: MessageEvent<AuthBroadcast>) => handler(e.data);
  return () => channel.close();
}
