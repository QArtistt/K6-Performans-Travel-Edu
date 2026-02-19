// Centralized environment configuration (no hardcoded URLs)
const overrideBaseUrl = __ENV.K6_BASE_URL || __ENV.BaseURL;
const overrideApiBaseUrl = __ENV.K6_API_BASE_URL || __ENV.ApiBaseURL;

if (!overrideBaseUrl || !overrideApiBaseUrl) {
  throw new Error(
    "Missing base URLs. Set BaseURL and ApiBaseURL (or K6_BASE_URL and K6_API_BASE_URL)."
  );
}

export const BASE_URL = overrideBaseUrl;
export const API_BASE_URL = overrideApiBaseUrl;

console.log(`BASE_URL: ${BASE_URL}, API_BASE_URL: ${API_BASE_URL}`);
