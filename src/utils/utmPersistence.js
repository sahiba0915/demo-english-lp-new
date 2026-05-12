/**
 * UTM Data Persistence Utility
 * (logic aligned with EnglishDemoMetaLP)
 */

const UTM_STORAGE_KEY = "utm_data";
const UTM_SESSION_KEY = "utm_session_active";
const UTM_REAL_FLAG_KEY = "utm_is_real"; // Flag to track if real UTM was present

/**
 * Extract UTM parameters from URL and store them
 * @param {string} url - The current URL (optional, defaults to window.location.href)
 * @returns {Object} - The extracted UTM parameters
 */
export function extractAndStoreUTM(url = null) {
  if (typeof window === "undefined") return {};

  try {
    const currentUrl = url || window.location.href;
    const urlObj = new URL(currentUrl);
    const params = new URLSearchParams(urlObj.search);

    const utms = {};
    for (const [key, value] of params.entries()) {
      if (key.startsWith("utm_")) {
        utms[key] = value;
      }
    }

    if (Object.keys(utms).length > 0) {
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utms));
      sessionStorage.setItem(UTM_SESSION_KEY, "true");
      localStorage.setItem(UTM_REAL_FLAG_KEY, "true"); // Mark that real UTM was captured
      console.log("UTM data stored:", utms);
    }

    return utms;
  } catch (error) {
    console.error("Error extracting UTM parameters:", error);
    return {};
  }
}

/**
 * Retrieve stored UTM data
 * @returns {Object} - The stored UTM parameters
 */
export function getStoredUTM() {
  if (typeof window === "undefined") return {};

  try {
    const utmData = localStorage.getItem(UTM_STORAGE_KEY);
    return utmData ? JSON.parse(utmData) : {};
  } catch (error) {
    console.error("Error retrieving UTM data:", error);
    return {};
  }
}

/**
 * Check if UTM session is active
 */
export function isUTMSessionActive() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(UTM_SESSION_KEY) === "true";
}

/**
 * Backwards-compatible alias used in this project
 */
export const hasActiveUTMSession = () => isUTMSessionActive();

/**
 * Check if real UTM parameters were captured (not defaults)
 */
export function hasRealUTM() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(UTM_REAL_FLAG_KEY) === "true";
}

/**
 * Clear UTM data (call this only on thank-you page)
 */
export function clearUTMData() {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(UTM_STORAGE_KEY);
    sessionStorage.removeItem(UTM_SESSION_KEY);
    localStorage.removeItem(UTM_REAL_FLAG_KEY);
    console.log("UTM data cleared");
  } catch (error) {
    console.error("Error clearing UTM data:", error);
  }
}

/**
 * Initialize UTM data on page load
 * This should be called in useEffect on every page
 * @param {string} url - Optional URL to extract UTM from
 * @returns {Object} - The UTM data
 */
export function initializeUTM(url = null) {
  if (typeof window === "undefined") return {};

  const currentUTM = extractAndStoreUTM(url);

  if (Object.keys(currentUTM).length === 0) {
    return getStoredUTM();
  }

  return currentUTM;
}

/**
 * Default UTM parameters when no UTM data is available
 * (taken from EnglishDemoMetaLP)
 */
const DEFAULT_UTM = {
  utm_source: "web_meta_new",
  utm_medium: "noutm",
  utm_campaign: "english_demo_new",
  utm_content: "english",
};

/**
 * Get UTM data for API calls
 * @returns {Object} - UTM data formatted for API calls
 */
export function getUTMForAPI() {
  const utmData = getStoredUTM();
  const hasUTM = Object.keys(utmData).length > 0;
  const isRealUTM = hasRealUTM();

  // If no UTM data exists, use default values
  const finalUTM = hasUTM ? utmData : DEFAULT_UTM;

  return {
    ...finalUTM,
    isUTM: isRealUTM ? "true" : "false",
  };
}

/**
 * Creates a query string from UTM data for URL construction
 * (helper used by CTA buttons)
 */
export function getUTMQueryString() {
  const utmData = getStoredUTM();

  if (Object.keys(utmData).length === 0) {
    return "";
  }

  try {
    const queryString = new URLSearchParams(utmData).toString();
    return queryString ? `?${queryString}` : "";
  } catch (error) {
    console.error("Error creating UTM query string:", error);
    return "";
  }
}
