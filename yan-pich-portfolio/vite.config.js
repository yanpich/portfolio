import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTFOLIO_JSON_PATH = path.resolve(__dirname, "src/data/portfolio.json");
const DEFAULT_SITE_URL = "https://yanpich.com";
const DEFAULT_PORTFOLIO_PATH = "/portfolio.html";

function normalizeSiteUrl(raw) {
  const trimmed = (raw || "").trim().replace(/\/+$/, "");
  return trimmed || DEFAULT_SITE_URL;
}

function normalizePortfolioPath(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed) return DEFAULT_PORTFOLIO_PATH;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function portfolioJsonWriterPlugin() {
  return {
    name: "portfolio-json-writer",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === "/portfolio.html" || req.url === "/portfolio") {
          req.url = "/";
        }
        next();
      });

      server.middlewares.use("/__cms/save-portfolio", (req, res, next) => {
        if (req.method !== "POST") {
          next();
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });

        req.on("end", () => {
          try {
            const parsed = JSON.parse(body);
            if (!parsed || typeof parsed !== "object" || !parsed.staffCard || !parsed.profile) {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: false, error: "Invalid portfolio JSON structure" }));
              return;
            }

            fs.writeFileSync(
              PORTFOLIO_JSON_PATH,
              `${JSON.stringify(parsed, null, 2)}\n`,
              "utf8"
            );

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true, path: "src/data/portfolio.json" }));
          } catch (err) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                ok: false,
                error: err instanceof Error ? err.message : "Failed to save JSON",
              })
            );
          }
        });
      });
    },
  };
}

function seoAssetsPlugin(siteUrl, portfolioPath, googleVerification) {
  return {
    name: "seo-assets",
    transformIndexHtml(html) {
      let next =
        siteUrl === DEFAULT_SITE_URL
          ? html
          : html.replaceAll(DEFAULT_SITE_URL, siteUrl);

      if (portfolioPath !== DEFAULT_PORTFOLIO_PATH) {
        next = next.replaceAll(
          `${siteUrl}${DEFAULT_PORTFOLIO_PATH}`,
          `${siteUrl}${portfolioPath}`
        );
      }

      if (googleVerification) {
        const tag = `    <meta name="google-site-verification" content="${escapeHtmlAttr(
          googleVerification
        )}" />\n`;
        next = next.replace("</head>", `${tag}  </head>`);
      }
      return next;
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          "  <url>",
          `    <loc>${siteUrl}${portfolioPath}</loc>`,
          `    <lastmod>${today}</lastmod>`,
          "    <changefreq>monthly</changefreq>",
          "    <priority>1.0</priority>",
          "  </url>",
          "</urlset>",
          "",
        ].join("\n"),
      });
    },
    writeBundle(outputOptions) {
      const outDir = outputOptions.dir || path.resolve(__dirname, "dist");
      const indexPath = path.join(outDir, "index.html");
      const targetName = portfolioPath.replace(/^\/+/, "");
      if (targetName && targetName !== "index.html" && fs.existsSync(indexPath)) {
        fs.copyFileSync(indexPath, path.join(outDir, targetName));
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL);
  const portfolioPath = normalizePortfolioPath(env.VITE_PORTFOLIO_PATH);
  const googleVerification = (env.VITE_GOOGLE_SITE_VERIFICATION || "").trim();

  return {
    plugins: [
      react(),
      portfolioJsonWriterPlugin(),
      seoAssetsPlugin(siteUrl, portfolioPath, googleVerification),
    ],
  };
});
