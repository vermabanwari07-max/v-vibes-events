import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const BASE_PATH = "/v-vibes-events";

// 1. Update next.config.ts for static export with basePath
const nextConfigContent = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "${BASE_PATH}",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
`;
fs.writeFileSync(path.join(root, "next.config.ts"), nextConfigContent, "utf8");

// 2. Remove server-only routes (API & Admin) for static GitHub Pages export
for (const rel of ["src/app/api", "src/app/admin"]) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    fs.rmSync(full, { recursive: true, force: true });
  }
}

// 3. Rewrite dynamic exports and static asset paths for GitHub Pages subpath
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      let text = fs.readFileSync(full, "utf8");
      const updated = text
        .replaceAll('export const dynamic = "force-dynamic";', 'export const dynamic = "force-static";')
        .replaceAll('"/images/', `"${BASE_PATH}/images/`)
        .replaceAll("'/images/", `'${BASE_PATH}/images/`)
        .replaceAll('"/videos/', `"${BASE_PATH}/videos/`)
        .replaceAll("'/videos/", `'${BASE_PATH}/videos/`);

      if (updated !== text) {
        fs.writeFileSync(full, updated, "utf8");
      }
    }
  }
}

walk(path.join(root, "src"));

// 4. Make sitemap.ts and robots.ts explicitly static
for (const seoFile of ["src/app/sitemap.ts", "src/app/robots.ts"]) {
  const p = path.join(root, seoFile);
  if (fs.existsSync(p)) {
    const txt = fs.readFileSync(p, "utf8");
    if (!txt.includes("force-static")) {
      fs.writeFileSync(p, `export const dynamic = "force-static";\n${txt}`, "utf8");
    }
  }
}

console.log("Prepared project for GitHub Pages static export.");
