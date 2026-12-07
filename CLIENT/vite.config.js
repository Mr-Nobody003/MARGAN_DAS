import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const isCloudflarePages =
  process.env.CF_PAGES === "1" || process.env.EXCLUDE_LARGE_ASSETS === "true";
const base = isGithubPages ? "/MARGAN_DAS/" : "/";

const MAX_CLOUDFLARE_ASSET_BYTES = 24 * 1024 * 1024; // 24 MiB (CF Pages limit is 25 MiB)

function excludeLargeFilesForCloudflare() {
  return {
    name: "exclude-large-files-for-cloudflare",
    closeBundle() {
      if (!isCloudflarePages) return;
      const distDir = path.resolve(process.cwd(), "dist");
      if (!fs.existsSync(distDir)) return;

      const pruneDir = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            pruneDir(fullPath);
            if (fs.readdirSync(fullPath).length === 0) {
              fs.rmdirSync(fullPath);
            }
          } else {
            const { size } = fs.statSync(fullPath);
            if (size > MAX_CLOUDFLARE_ASSET_BYTES) {
              fs.unlinkSync(fullPath);
              const sizeMiB = (size / (1024 * 1024)).toFixed(2);
              console.log(
                `[cloudflare-pages] Excluded ${path.relative(distDir, fullPath)} (${sizeMiB} MiB > 24 MiB); served from GitHub raw.`
              );
            }
          }
        }
      };

      pruneDir(distDir);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base,
  define: {
    __USE_GITHUB_LARGE_ASSETS__: JSON.stringify(isCloudflarePages),
  },
  plugins: [tailwindcss(), react(), excludeLargeFilesForCloudflare()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion", "lenis"],
          "vendor-icons": ["react-icons"],
          "vendor-spline": ["@splinetool/react-spline", "@splinetool/runtime"],
          "vendor-three": ["three", "@react-three/fiber", "@react-three/drei"],
        },
      },
    },
  },
});
