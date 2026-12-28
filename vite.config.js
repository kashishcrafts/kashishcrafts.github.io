import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The resume button appears once this file exists in public/.
const RESUME = "Kashish-Shaikh-Resume.pdf";

export default defineConfig({
  plugins: [react()],
  define: {
    __RESUME__: JSON.stringify(existsSync(`public/${RESUME}`) ? `/${RESUME}` : null),
  },
});
