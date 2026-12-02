import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const routes = [
  {
    path: "/",
    contentType: "text/html",
    validate: body => body.includes("<title>Blueprint Atlas")
  },
  {
    path: "/blueprints/json-workbench/",
    contentType: "text/html",
    validate: body => body.includes("<title>JSON Workbench")
  },
  {
    path: "/blueprints/json-workbench/manifest.json",
    contentType: "application/json",
    validate: body => {
      const manifest = JSON.parse(body);
      return manifest.id === "json-workbench" && manifest.evidence?.level === "automated-verified";
    }
  },
  {
    path: "/blueprints/devtool-launch-kit/",
    contentType: "text/html",
    validate: body => body.includes("<title>Hookscope") && body.includes("Your webhooks")
  },
  {
    path: "/blueprints/devtool-launch-kit/docs/quickstart.html",
    contentType: "text/html",
    validate: body => body.includes("<title>Quickstart") && body.toLowerCase().includes("first event")
  },
  {
    path: "/blueprints/devtool-launch-kit/pricing.html",
    contentType: "text/html",
    validate: body => body.includes("<title>Pricing") && body.includes("Sample pricing only")
  },
  {
    path: "/blueprints/devtool-launch-kit/changelog.html",
    contentType: "text/html",
    validate: body => body.includes("<title>Changelog") && body.includes("Sample changelog")
  },
  {
    path: "/blueprints/devtool-launch-kit/manifest.json",
    contentType: "application/json",
    validate: body => {
      const manifest = JSON.parse(body);
      return manifest.id === "devtool-launch-kit" && manifest.evidence?.level === "automated-verified";
    }
  },
  {
    path: "/methodology.html",
    contentType: "text/html",
    validate: body => body.includes("Build methodology")
  }
];

export async function verifyDeployment(siteUrl, fetchImpl = fetch) {
  const base = new URL(siteUrl);
  assert.ok(["https:", "http:"].includes(base.protocol), "site URL must use HTTP or HTTPS");
  assert.ok(
    base.protocol === "https:" || ["localhost", "127.0.0.1"].includes(base.hostname),
    "non-local deployment URLs must use HTTPS"
  );

  const checked = [];
  for (const route of routes) {
    const url = new URL(route.path, base);
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, `${route.path} should return HTTP 200 (received ${response.status})`);
    const contentType = response.headers.get("content-type") || "";
    assert.ok(contentType.includes(route.contentType), `${route.path} should return ${route.contentType}`);
    const body = await response.text();
    assert.ok(route.validate(body), `${route.path} failed its content/evidence assertion`);
    checked.push(route.path);
  }
  return checked;
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invokedPath) {
  const siteUrl = process.argv[2] || process.env.SITE_URL;
  if (!siteUrl) {
    console.error("Usage: npm run smoke:deployed -- https://your-pages-project.pages.dev");
    process.exitCode = 2;
  } else {
    try {
      const checked = await verifyDeployment(siteUrl);
      console.log(`Deployment smoke passed: ${checked.length} routes on ${new URL(siteUrl).origin}`);
      for (const route of checked) console.log(`  OK ${route}`);
    } catch (error) {
      console.error(`Deployment smoke failed: ${error.message}`);
      process.exitCode = 1;
    }
  }
}
