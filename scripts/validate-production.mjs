const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
const tableo = (process.env.NEXT_PUBLIC_TABLEO_WIDGET_URL || "").trim();
const errors = [];

if (!siteUrl) {
  errors.push("NEXT_PUBLIC_SITE_URL is missing.");
} else {
  try {
    const parsedSiteUrl = new URL(siteUrl);
    if (parsedSiteUrl.protocol !== "https:") {
      errors.push("NEXT_PUBLIC_SITE_URL must use https:// in production.");
    }
    if (parsedSiteUrl.username || parsedSiteUrl.password || parsedSiteUrl.search || parsedSiteUrl.hash) {
      errors.push("NEXT_PUBLIC_SITE_URL must be a clean canonical website URL without credentials, query parameters or fragments.");
    }
    if (parsedSiteUrl.pathname !== "/") {
      errors.push("NEXT_PUBLIC_SITE_URL must point to the domain root, without a path.");
    }
    if (/localhost|127\.0\.0\.1/i.test(parsedSiteUrl.hostname)) {
      errors.push("NEXT_PUBLIC_SITE_URL must not point to localhost in production.");
    }
    if (/your-domain|your-real-domain|example|\.test$|\.invalid$/i.test(parsedSiteUrl.hostname)) {
      errors.push("NEXT_PUBLIC_SITE_URL is still a placeholder; set the real restaurant domain.");
    }
  } catch {
    errors.push("NEXT_PUBLIC_SITE_URL must be a valid absolute URL.");
  }
}

if (!tableo) {
  errors.push("NEXT_PUBLIC_TABLEO_WIDGET_URL is missing.");
} else {
  try {
    const parsedTableoUrl = new URL(tableo);
    if (parsedTableoUrl.protocol !== "https:" || parsedTableoUrl.hostname !== "app.tableo.com" || !parsedTableoUrl.pathname.startsWith("/widget/")) {
      errors.push("NEXT_PUBLIC_TABLEO_WIDGET_URL must be a confirmed HTTPS Tableo widget URL.");
    }
  } catch {
    errors.push("NEXT_PUBLIC_TABLEO_WIDGET_URL must be a valid absolute URL.");
  }
}

if (errors.length) {
  console.error("\nProduction environment check failed:\n");
  for (const error of errors) console.error(`- ${error}`);
  console.error("\nSee .env.production.example and PRODUCTION-CHECKLIST.md.\n");
  process.exit(1);
}

console.log("Production environment check passed.");
