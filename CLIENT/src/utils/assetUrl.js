const GITHUB_RAW_PUBLIC_BASE =
  "https://raw.githubusercontent.com/Mr-Nobody003/MARGAN_DAS/main/CLIENT/public";

/**
 * Resolves paths for large static assets (e.g. >25 MiB 3D models).
 * When built on Cloudflare Pages (CF_PAGES=1) or served from *.pages.dev,
 * large files are excluded from dist/ and fetched directly from GitHub.
 */
export function getLargeAssetUrl(relativePath) {
  const cleanPath = relativePath.replace(/^\.?\//, "");

  const useRemoteBuild =
    typeof __USE_GITHUB_LARGE_ASSETS__ !== "undefined" &&
    __USE_GITHUB_LARGE_ASSETS__;

  const isPagesHost =
    typeof window !== "undefined" &&
    window.location.hostname.endsWith(".pages.dev");

  if (useRemoteBuild || isPagesHost) {
    return `${GITHUB_RAW_PUBLIC_BASE}/${cleanPath}`;
  }

  return `./${cleanPath}`;
}

