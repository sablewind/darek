import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  build: { rolldownOptions: { input: { app: "index.html", showcase: "showcase.html" } } },
  test: { include: ["src/**/*.test.ts"] },
});
