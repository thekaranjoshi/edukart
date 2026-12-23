import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const demo = env.VITE_DEMO === "true";
  return {
    base: env.VITE_BASE || "/",
    plugins: [react()],
    // the demo code and sample images live in ../shared
    server: { port: 3000, strictPort: true, fs: { allow: [".."] } },
    preview: { port: 3000 },
    build: demo ? { outDir: "../demo-dist", emptyOutDir: true } : { outDir: "build" },
  };
});
