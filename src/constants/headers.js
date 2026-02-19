import { BASE_URL } from "../api/endpoints.js";

const baseOrigin = BASE_URL.replace(/\/$/, "");

// Common HTTP headers
export const commonHeaders = {
  "sec-ch-ua": `"Not(A:Brand";v="8", "Chromium";v="144", "Google Chrome";v="144"`,
  "sec-ch-ua-mobile": `?0`,
  "sec-ch-ua-platform": `"macOS"`,
  "accept-encoding": `gzip, deflate, br, zstd`,
  "accept-language": `en-US,en;q=0.9`,
};

// Browser navigation headers
export const browserHeaders = {
  ...commonHeaders,
  "upgrade-insecure-requests": `1`,
  accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`,
  "sec-fetch-site": `none`,
  "sec-fetch-mode": `navigate`,
  "sec-fetch-user": `?1`,
  "sec-fetch-dest": `document`,
  priority: `u=0, i`,
};

// API request headers
export const apiHeaders = {
  ...commonHeaders,
  accept: `application/json, text/plain, */*`,
  "content-type": `application/json`,
  origin: baseOrigin,
  "sec-fetch-site": `same-site`,
  "sec-fetch-mode": `cors`,
  "sec-fetch-dest": `empty`,
  referer: `${baseOrigin}/`,
  priority: `u=1, i`,
};

// CORS preflight headers
export const corsHeaders = {
  accept: `*/*`,
  "access-control-request-method": `POST`,
  "access-control-request-headers": `content-type,turna-session-id,turna-session-token`,
  origin: baseOrigin,
  "sec-fetch-mode": `cors`,
  "sec-fetch-site": `same-site`,
  "sec-fetch-dest": `empty`,
  referer: `${baseOrigin}/`,
  "accept-encoding": `gzip, deflate, br, zstd`,
  "accept-language": `en-US,en;q=0.9`,
  priority: `u=1, i`,
};

// Function to create headers with session info
export function createApiHeaders(sessionId, sessionToken) {
  return {
    ...apiHeaders,
    "turna-session-id": sessionId,
    "turna-session-token": sessionToken,
  };
}
