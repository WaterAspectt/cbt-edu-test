import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

export const ADMIN_USERNAME = "admin";
export const ADMIN_INTERNAL_EMAIL = "admin@edutest-cbt.id";
export const PORTAL_SESSION_KEY = "edutest_portal_active_login_v6";
export const PORTAL_INTERNAL_HOP_KEY = "edutest_portal_internal_hop_v6";

const firebaseConfig = {
  apiKey: "AIzaSyCWrrkDVuCEGFr5pulrRHxPpkfy6nN657o",
  authDomain: "cbt-edu-test.firebaseapp.com",
  databaseURL: "https://cbt-edu-test-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cbt-edu-test",
  storageBucket: "cbt-edu-test.firebasestorage.app",
  messagingSenderId: "556399531057",
  appId: "1:556399531057:web:9c52acf41b299f43d27110",
  measurementId: "G-KC6EHXGEYN"
};

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.databaseURL);
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
setPersistence(auth, browserSessionPersistence).catch(() => {});
const db = getDatabase(app);

export function markPortalActiveLogin() {
  try {
    sessionStorage.setItem(PORTAL_SESSION_KEY, "1");
    sessionStorage.setItem(PORTAL_INTERNAL_HOP_KEY, String(Date.now()));
  } catch {}
}

export function markInternalPortalNav() {
  window.__spensaInternalNav = true;
  try {
    sessionStorage.setItem(PORTAL_INTERNAL_HOP_KEY, String(Date.now()));
  } catch {}
}

export function hasValidPortalLoginSession() {
  try {
    return sessionStorage.getItem(PORTAL_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function clearPortalLoginSession() {
  try {
    sessionStorage.removeItem(PORTAL_SESSION_KEY);
    sessionStorage.removeItem(PORTAL_INTERNAL_HOP_KEY);
  } catch {}
}

export function bindPortalSessionExitGuard() {
  document.addEventListener("click", (e) => {
    const link = e.target?.closest?.("a[href]");
    if (!link) return;
    const href = String(link.getAttribute("href") || "");
    if (/^(dashboard|impor-pdf)\.html(\?|$)/i.test(href)) {
      markInternalPortalNav();
    }
  }, true);

  window.addEventListener("pagehide", () => {
    if (!window.__spensaInternalNav) {
      clearPortalLoginSession();
    }
  });
}

export const FIREBASE_DB_URL = firebaseConfig.databaseURL;
export { app, auth, db };
