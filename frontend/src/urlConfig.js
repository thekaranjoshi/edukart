const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:2000").replace(/\/+$/, "");

export const isDemo = import.meta.env.VITE_DEMO === "true";
export const api = `${baseUrl}/api`;
export const adminUrl = import.meta.env.VITE_ADMIN_URL || "http://localhost:4000";
