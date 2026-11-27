import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// During development the FastAPI backend runs on port 13101.
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    proxy: {
      "/api": "http://127.0.0.1:13101",
    },
  },
});
