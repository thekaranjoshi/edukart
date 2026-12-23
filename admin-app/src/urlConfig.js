const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:2000").replace(/\/+$/, "");

export const isDemo = import.meta.env.VITE_DEMO === "true";
export const api = `${baseUrl}/api`;
export const shopUrl = import.meta.env.VITE_SHOP_URL || "http://localhost:3000";
