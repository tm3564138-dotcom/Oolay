import type { NextConfig } from "next";

// The Base44 preview proxy serves the app from https://3000-<suffix>, which is a
// different origin than the dev server sees. Next gates dev assets/HMR on the
// request origin, so allow the preview origin while previewing only.
const previewOrigins: string[] = [];
if (
  process.env.BASE44_PREVIEW_MODE === "1" &&
  process.env.BASE44_PUBLIC_HOST_SUFFIX
) {
  previewOrigins.push(`3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`);
}

const nextConfig: NextConfig = {
  ...(previewOrigins.length > 0 ? { allowedDevOrigins: previewOrigins } : {}),
};

export default nextConfig;
