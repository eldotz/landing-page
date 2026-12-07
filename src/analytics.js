import { PRODUCTION_ORIGIN } from "../scripts/site-origin.mjs";

const firebaseConfig = {
  apiKey: "AIzaSyBRNCLSe0k2772mhSrwfBw41EVY9CUWrOc",
  authDomain: "eldotz-974de.firebaseapp.com",
  projectId: "eldotz-974de",
  storageBucket: "eldotz-974de.firebasestorage.app",
  messagingSenderId: "573875625182",
  appId: "1:573875625182:web:2b5c0fcfeae9d55b60364f",
  measurementId: "G-Q2DYJ2PSK7",
};

const disabledKey = `ga-disable-${firebaseConfig.measurementId}`;
let starting = false;
let started = false;

export function canUseVisitAnalytics() {
  return import.meta.env.PROD && window.location.origin === PRODUCTION_ORIGIN;
}

export async function setVisitAnalytics(enabled) {
  // Google's per-measurement opt-out also stops an already loaded tag.
  window[disabledKey] = !enabled;
  if (!enabled || starting || started) return;

  starting = true;
  try {
    const [{ initializeApp }, { initializeAnalytics, isSupported, logEvent, setConsent }] =
      await Promise.all([import("firebase/app"), import("firebase/analytics")]);
    if (!(await isSupported()) || window[disabledKey]) return;

    setConsent({
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    const analytics = initializeAnalytics(initializeApp(firebaseConfig), {
      config: {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        send_page_view: false,
        page_location: window.location.origin + window.location.pathname,
        page_referrer: document.referrer ? new URL(document.referrer).origin : "",
      },
    });
    // Each blog link loads a new document. No router or history listener needed.
    logEvent(analytics, "page_view");
    started = true;
  } catch {
    // Blocked analytics must not affect the website.
  } finally {
    starting = false;
  }
}
