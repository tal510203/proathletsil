import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Output directory — this is what you upload to your host
    outDir: "dist",
    // Inline small assets (icons, fonts) directly into the bundle
    assetsInlineLimit: 4096,
    // Produce a sourcemap for debugging in production
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split vendor libraries into a separate chunk for better caching
        manualChunks: {
          react: ["react", "react-dom"],
          recharts: ["recharts"],
          lucide: ["lucide-react"],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
