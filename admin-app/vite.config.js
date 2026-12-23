import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const demo = env.VITE_DEMO === "true";
  return {
    base: env.VITE_BASE || "/",
    plugins: [react()],
    // the demo code and sample images live in ../shared
    server: { port: 4000, strictPort: true, fs: { allow: [".."] } },
    preview: { port: 4000 },
    // the demo admin is published inside the shop's folder, at /edukart/admin/
    build: demo ? { outDir: "../demo-dist/admin", emptyOutDir: true } : { outDir: "build" },
  };
});
