import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";
import { readFileSync } from "node:fs";

const colorTokens = readFileSync(path.resolve(__dirname, "src/colors.css"), "utf8");
const lightThemeColor = colorTokens.match(/--browser-theme-color:\s*([^;]+);/)?.[1]?.trim();
if (!lightThemeColor) throw new Error("Missing --browser-theme-color in src/colors.css");

//* 🌀:1 Images and markdown can now sudo use this too
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      includeAssets: ["favicon.ico", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png"],
      manifest: {
        name: "Kavanet.io",
        short_name: "Kavanet",
        description: "Personal projects and experiences by Kavanet.",
        start_url: "/",
        display: "standalone",
        theme_color: lightThemeColor,
        background_color: lightThemeColor,
        icons: [
          {
            src: "/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: path.resolve(__dirname, "src"),
      },
    ],
  },
});
