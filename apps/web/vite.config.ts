import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// NEW: Vite configuration for HMS Migration
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // REUSING: Same alias used in Next.js
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    proxy: {
      // CHANGED: Forwarding API requests to NestJS backend
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
      // NEW: Socket.IO proxying
      "/socket.io": {
        target: "http://localhost:3001",
        ws: true,
      },
    },
  },
});
