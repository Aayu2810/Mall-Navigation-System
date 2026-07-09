import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Removed: @replit/vite-plugin-runtime-error-modal (Replit only)
    // Removed: vite-plugin-meta-images (Replit only)
    // Removed: @replit/vite-plugin-cartographer (Replit only)
    // Removed: @replit/vite-plugin-dev-banner (Replit only)
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client/src"),
      "@shared": path.resolve(__dirname, "shared"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },
  css: {
    postcss: {
      plugins: [],
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: "localhost",
    port: 5000,
    fs: {
      strict: false, // Changed from true for local development
    },
  },
});