import http from "k6/http";
import { check } from "k6";

// Generic HTTP request wrapper with error handling
export function makeRequest(method, url, body = null, params = {}) {
  const resp = http.request(method, url, body, params);
  return resp;
}

// HTTP GET with check
export function httpGet(url, params, checkStatus = true) {
  const resp = http.get(url, params);
  
  if (checkStatus) {
    const checkResult = check(resp, {
      [`GET ${url} - status equals 200`]: (r) => r.status === 200,
    });
    console.log(`✓ GET ${url} - Status: ${resp.status} - Check: ${checkResult ? '✓ PASS' : '✗ FAIL'}`);
  }
  
  return resp;
}

// HTTP POST with check
export function httpPost(url, body, params, checkStatus = true) {
  const resp = http.post(url, body, params);
  
  if (checkStatus) {
    const checkResult = check(resp, {
      [`POST ${url} - status equals 200`]: (r) => r.status === 200,
    });
    console.log(`✓ POST ${url} - Status: ${resp.status} - Check: ${checkResult ? '✓ PASS' : '✗ FAIL'}`);
  }
  
  return resp;
}

// HTTP OPTIONS (CORS preflight)
export function httpOptions(url, params, checkStatus = false) {
  const resp = http.options(url, params);
  
  if (checkStatus) {
    check(resp, {
      [`OPTIONS ${url} - status equals 200 or 204`]: (r) => r.status === 200 || r.status === 204,
    });
  }
  
  return resp;
}

// Advanced check with custom validation
export function validateResponse(resp, checks) {
  return check(resp, checks);
}

// Extract JSON response
export function getJsonResponse(resp) {
  try {
    return resp.json();
  } catch (e) {
    console.error(`Failed to parse JSON response: ${e}`);
    return null;
  }
}
