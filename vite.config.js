import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three")) return "vendor-three";
          if (id.includes("node_modules/@react-three")) return "vendor-r3f";
          if (id.includes("node_modules/gsap") || id.includes("node_modules/lenis")) {
            return "vendor-motion";
          }
        },
      },
    },
  },
});
