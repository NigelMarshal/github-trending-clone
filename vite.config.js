import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /developers is a page and an API address: a page load gets the app, a data call goes to the API
const api = {
  target: "https://gh-trending-api.herokuapp.com",
  changeOrigin: true,
  bypass: (req) =>
    req.headers.accept?.includes("text/html") ? "/index.html" : undefined,
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: { "/repositories": api, "/developers": api },
  },
  build: { outDir: "build" },
});
