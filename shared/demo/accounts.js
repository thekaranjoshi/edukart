// Accounts that exist only in the browser demo. The real backend has no default accounts.
export const DEMO_ACCOUNTS = {
  shopper: { email: "shopper@example.com", password: "demo1234" },
  admin: { email: "admin@example.com", password: "demo1234" },
};
export const DEMO_DB_KEY = "edukart.demo.db.v1";

export function resetDemo() {
  Object.keys(window.localStorage)
    .filter((key) => key.startsWith("edukart."))
    .forEach((key) => window.localStorage.removeItem(key));
  window.location.reload();
}
