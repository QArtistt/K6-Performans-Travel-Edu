// Date helper utilities
export function getCurrentDate() {
  const now = new Date();
  return now.toISOString().split("T")[0];
}

export function getDateAfterDays(days) {
  const now = new Date();
  now.setDate(now.getDate() + days);
  return now.toISOString().split("T")[0];
}

export function formatDate(date, format = "YYYY-MM-DD") {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  
  return format
    .replace("YYYY", year)
    .replace("MM", month)
    .replace("DD", day);
}

export function getRandomFutureDate(minDays = 1, maxDays = 30) {
  const days = Math.floor(Math.random() * (maxDays - minDays + 1)) + minDays;
  return getDateAfterDays(days);
}
