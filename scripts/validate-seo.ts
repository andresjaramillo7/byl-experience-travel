import { siteConfig } from "@/config/site";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { existsSync } from "fs";
import { resolve } from "path";

const PUBLIC_DIR = resolve(process.cwd(), "public");

function validateMetadata() {
  console.log("\n[1] Validating metadata...");

  if (!siteConfig.seo.title) {
    throw new Error("SEO title is missing in siteConfig");
  }
  console.log("  ✓ title exists");

  if (!siteConfig.seo.description) {
    throw new Error("SEO description is missing in siteConfig");
  }
  console.log("  ✓ description exists");

  if (siteConfig.seo.description.length > 160) {
    throw new Error(
      `SEO description too long (${siteConfig.seo.description.length}/160)`
    );
  }
  console.log(`  ✓ description length OK (${siteConfig.seo.description.length}/160)`);

  if (!siteConfig.baseUrl.startsWith("http")) {
    throw new Error("baseUrl must start with http or https");
  }
  console.log("  ✓ baseUrl is valid");

  console.log("  ✓ Metadata validation passed");
}

function validateOgImage() {
  console.log("\n[2] Validating OG image...");

  const ogImagePath = resolve(PUBLIC_DIR, "og.webp");

  if (!existsSync(ogImagePath)) {
    throw new Error("og.webp not found in public/ directory");
  }
  console.log("  ✓ og.webp exists");
  console.log("  ✓ OG image validation passed");
}

function validateSitemap() {
  console.log("\n[3] Validating sitemap...");

  const sitemapEntries = sitemap();

  if (!Array.isArray(sitemapEntries) || sitemapEntries.length === 0) {
    throw new Error("Sitemap is empty");
  }
  console.log(`  ✓ sitemap has ${sitemapEntries.length} entries`);

  const urls = new Set<string>();

  for (const entry of sitemapEntries) {
    if (!entry.url.startsWith("http")) {
      throw new Error(`Sitemap entry "${entry.url}" is not an absolute URL`);
    }

    if (urls.has(entry.url)) {
      throw new Error(`Duplicate URL in sitemap: ${entry.url}`);
    }
    urls.add(entry.url);

    if (entry.priority !== undefined && (entry.priority < 0 || entry.priority > 1)) {
      throw new Error(
        `Invalid priority ${entry.priority} for ${entry.url} (must be 0.0-1.0)`
      );
    }
  }

  console.log("  ✓ All URLs are absolute");
  console.log("  ✓ No duplicate URLs");
  console.log("  ✓ Priority values valid");
  console.log("  ✓ Sitemap validation passed");
}

function validateRobots() {
  console.log("\n[4] Validating robots.txt...");

  const isProduction = process.env.NODE_ENV === "production";
  const robotRules = robots();

  if (isProduction) {
    if (!robotRules.sitemap) {
      throw new Error("robots.txt missing sitemap in production");
    }
    console.log("  ✓ sitemap present in production mode");
  }

  console.log("  ✓ Robots validation passed");
}

function runValidation() {
  console.log("=".repeat(50));
  console.log("SEO Validation Script");
  console.log("=".repeat(50));

  try {
    validateMetadata();
    validateOgImage();
    validateSitemap();
    validateRobots();

    console.log("\n" + "=".repeat(50));
    console.log("SEO validation passed");
    console.log("=".repeat(50));
    process.exit(0);
  } catch (error) {
    console.error("\n❌ Validation failed:", (error as Error).message);
    process.exit(1);
  }
}

runValidation();
