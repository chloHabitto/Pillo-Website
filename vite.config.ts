import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
// GitHub Pages serves the site from /Pillo-Website/. Change to "/" for a custom domain.
export default defineConfig({
  base: "/Pillo-Website/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
