import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

// pnpm workspace root — Next resolves `next` from here without scanning unrelated apps.
const workspaceRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const nextConfig: NextConfig = {
  turbopack: {
    root: workspaceRoot,
  },
};

export default nextConfig;
