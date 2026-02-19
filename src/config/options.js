// Smoke test configuration
export const smokeTestOptions = {
  stages: [
    { target: 20, duration: "10s" },
    { target: 20, duration: "15s" },
    { target: 0, duration: "5s" },
  ],
  thresholds: {
    http_req_duration: ["p(95)<1500"],
    http_req_failed: ["rate<0.01"],
  },
};

// Load test configuration
export const loadTestOptions = {
  stages: [
    { target: 200, duration: "5m" },
    { target: 200, duration: "20m" },
    { target: 0, duration: "5m" },
  ],
  thresholds: {
    http_req_duration: ["p(95)<1200"],
    http_req_failed: ["rate<0.005"],
  },
};

// Stress test configuration
export const stressTestOptions = {
  stages: [
    { target: 200, duration: "3m" },
    { target: 300, duration: "5m" },
    { target: 400, duration: "5m" },
    { target: 500, duration: "5m" },
    { target: 0, duration: "5m" },
  ],
  thresholds: {
    http_req_duration: ["p(95)<5000"],
    http_req_failed: ["rate<0.05"],
  },
};

// Spike test configuration
export const spikeTestOptions = {
  stages: [
    { target: 0, duration: "10s" },
    { target: 400, duration: "10s" },
    { target: 0, duration: "30s" },
  ],
  thresholds: {
    http_req_duration: ["p(95)<5000"],
    http_req_failed: ["rate<0.1"],
  },
};

const testProfile = (__ENV.K6_TEST_PROFILE || "load").toLowerCase();
const baseOptions =
  testProfile === "stress"
    ? stressTestOptions
    : testProfile === "smoke"
    ? smokeTestOptions
    : testProfile === "spike"
    ? spikeTestOptions
    : loadTestOptions;

// Default options for API-only tests
export const options = baseOptions;

const browserOnly = String(__ENV.K6_ONLY_BROWSER || "").toLowerCase() === "true";

const defaultBrowserStartTime = () => {
  if (browserOnly) {
    return "0s";
  }

  switch (testProfile) {
    case "stress":
      // 3m + 5m + 5m + 5m ramp to peak
      return "18m";
    case "load":
      // 5m ramp to steady load
      return "5m";
    case "spike":
      // Peak begins after the 10s ramp
      return "10s";
    case "smoke":
      return "10s";
    default:
      return "15s";
  }
};

const browserScenario = {
  executor: "shared-iterations",
  vus: Number(__ENV.K6_BROWSER_VUS || 3),
  iterations: Number(__ENV.K6_BROWSER_ITERATIONS || 3),
  startTime: __ENV.K6_BROWSER_START_TIME || defaultBrowserStartTime(),
  exec: "browserFlow",
  options: {
    browser: { type: "chromium" },
  },
};

// Options for hybrid tests (API + browser)
export const hybridOptions = {
  scenarios: browserOnly
    ? {
        browser: browserScenario,
      }
    : {
        api: {
          executor: "ramping-vus",
          stages: baseOptions.stages,
          exec: "apiFlow",
        },
        browser: browserScenario,
      },
  thresholds: baseOptions.thresholds,
};
