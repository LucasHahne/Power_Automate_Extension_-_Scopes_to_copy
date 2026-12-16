/**
 * Single source of truth for the "What's new" release popup.
 *
 * On every version bump:
 *   1. Update `package.json` and `public/manifest.json` versions.
 *   2. Update `WHATS_NEW.version` and `WHATS_NEW.highlights` below.
 *   3. Keep the README "Version history" in sync.
 *
 * If `WHATS_NEW.version` ever falls out of sync with the manifest version,
 * the popup still shows for the manifest version and uses these highlights,
 * so a forgotten notes bump never hides the popup.
 */

/** Chrome Web Store reviews page for this extension. */
export const CHROME_STORE_REVIEWS_URL =
  "https://chromewebstore.google.com/detail/hfbdkblkbenbeeoccmbpmpgkakmckdmc/reviews";

export interface WhatsNew {
  version: string;
  highlights: string[];
}

export const WHATS_NEW: WhatsNew = {
  version: "2.2.0.0",
  highlights: [
    "New layout: prebuilt scopes are now shown as one card per connector. Click a card to open its scopes, and click more cards to have several connectors open at once. Close one with its × button or by clicking its card again. The panel remembers which connectors you had open.",
    "Fresh look: a dark header with the extension logo, rounded cards and a calmer blue accent colour throughout the panel.",
    "Settings moved behind the gear icon in the top-right corner of the header, so the scopes get more room.",
    "Copy expression on JSON click is now off by default for new installs. Turn it on in the settings if you want it.",
    "New search box: type part of a scope or connector name to find matching scopes across every connector at once.",
  ],
};
