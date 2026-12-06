import { blueprints } from "../src/catalog.mjs";
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const port = 4187;
const server = spawn(process.execPath, ['scripts/serve.mjs', 'dist', String(port)], { stdio: 'ignore' });
const base = `http://127.0.0.1:${port}`;

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

try {
  let ready = false;
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(base);
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(100);
  }
  assert.equal(ready, true, 'preview server should start');

  const routes = [
    ['/', 'text/html'],
    ['/styles.css', 'text/css'],
    ['/src/app.js', 'javascript'],
    ['/src/catalog.mjs', 'javascript'],
    ['/assets/favicon.svg', 'image/svg+xml'],
    ['/assets/og-blueprint-atlas.svg', 'image/svg+xml'],
    ...["commerce-storefront", "operations-dashboard", "appointment-booking", "creative-portfolio"].flatMap(slug => [
      [`/assets/previews/${slug}-desktop.webp`, 'image/webp'],
      [`/assets/previews/${slug}-mobile.webp`, 'image/webp']
    ]),
    ['/robots.txt', 'text/plain'],
    ['/llms.txt', 'text/plain'],
    ['/llms-full.txt', 'text/plain'],
    ['/registry.json', 'application/json'],
    ['/methodology.html', 'text/html'],
    ['/compare/', 'text/html'],
    ['/compare/comparison.js', 'text/javascript'],
    ['/compare/comparison.json', 'application/json'],
    ...blueprints.map(item => [`/blueprint/${item.id}/`, 'text/html']),
    ...blueprints.map(item => [`/blueprint/${item.id}.md`, 'text/markdown']),
    ['/blueprints/json-workbench/', 'text/html'],
    ['/blueprints/json-workbench/manifest.json', 'application/json'],
    ['/blueprints/devtool-launch-kit/', 'text/html'],
    ['/blueprints/devtool-launch-kit/docs/quickstart.html', 'text/html'],
    ['/blueprints/devtool-launch-kit/pricing.html', 'text/html'],
    ['/blueprints/devtool-launch-kit/changelog.html', 'text/html'],
    ['/blueprints/devtool-launch-kit/manifest.json', 'application/json'],
    ['/blueprints/micro-saas-marketing-kit/', 'text/html'],
    ['/blueprints/micro-saas-marketing-kit/manifest.json', 'application/json'],
    ['/blueprints/micro-saas-marketing-kit/pricing.html', 'text/html'],
    ['/blueprints/micro-saas-marketing-kit/docs/quickstart.html', 'text/html'],
    ['/blueprints/micro-saas-marketing-kit/changelog.html', 'text/html'],
    ['/blueprints/micro-saas-marketing-kit/privacy.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/manifest.json', 'application/json'],
    ['/blueprints/service-agency-leadgen-kit/services.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/work.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/process.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/pricing.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/about.html', 'text/html'],
    ['/blueprints/service-agency-leadgen-kit/contact.html', 'text/html'],
    ['/blueprints/commerce-storefront/', 'text/html'],
    ['/blueprints/commerce-storefront/manifest.json', 'application/json'],
    ['/blueprints/operations-dashboard/', 'text/html'],
    ['/blueprints/operations-dashboard/manifest.json', 'application/json'],
    ['/blueprints/appointment-booking/', 'text/html'],
    ['/blueprints/appointment-booking/manifest.json', 'application/json'],
    ['/blueprints/creative-portfolio/', 'text/html'],
    ['/blueprints/creative-portfolio/manifest.json', 'application/json'],
    ['/blueprints/forma-modular-desk-configurator/', 'text/html'],
    ['/blueprints/forma-modular-desk-configurator/manifest.json', 'application/json'],
    ['/blueprints/forma-modular-desk-configurator/core.js', 'javascript'],
    ['/blueprints/forma-modular-desk-configurator/app.js', 'javascript'],
    ['/blueprints/forma-modular-desk-configurator/styles.css', 'text/css'],
    ['/blueprints/tracepath-api-lifecycle-explainer/', 'text/html'],
    ['/blueprints/tracepath-api-lifecycle-explainer/manifest.json', 'application/json'],
    ['/blueprints/fieldnote-pwa/', 'text/html'],
    ['/blueprints/fieldnote-pwa/manifest.json', 'application/json'],
    ['/blueprints/fieldnote-pwa/manifest.webmanifest', 'application/manifest+json'],
    ['/blueprints/fieldnote-pwa/sw.js', 'javascript'],
    ['/blueprints/fieldnote-pwa/offline.html', 'text/html'],
    ['/blueprints/fieldnote-pwa/icons/icon-192.svg', 'image/svg+xml'],
    ['/blueprints/fieldnote-pwa/icons/icon-512.svg', 'image/svg+xml'],
    ['/blueprints/tracepath-api-lifecycle-explainer/core.js', 'javascript'],
    ['/blueprints/tracepath-api-lifecycle-explainer/app.js', 'javascript'],
    ['/blueprints/tracepath-api-lifecycle-explainer/styles.css', 'text/css'],
    ['/assets/provenance.json', 'application/json']
  ];
  for (const [route, expected] of routes) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200, `${route} should return 200`);
    assert.ok((response.headers.get('content-type') || '').includes(expected), `${route} should have ${expected} content type`);
    if (expected === 'image/webp') assert.ok((await response.arrayBuffer()).byteLength > 1024, `${route} should serve non-empty optimized WebP bytes`);
  }
  const comparisonPage = await (await fetch(base + '/compare/')).text();
  assert.match(comparisonPage, /BUYER DECISION WORKSPACE/);
  assert.match(comparisonPage, /Integration effort:/);
  assert.equal((comparisonPage.match(/data-kit=/g) || []).length, 11, 'comparison must expose all eleven runnable packages');
  const comparisonData = await (await fetch(base + '/compare/comparison.json')).json();
  const comparisonLabels = comparisonData.matrix.map(row => row.label);
  assert.ok(comparisonLabels.includes('Production handoff work'));
  assert.ok(comparisonLabels.includes('Usage rights'));

  const llmsIndex = await (await fetch(base + '/llms.txt')).text();
  const llmsFull = await (await fetch(base + '/llms-full.txt')).text();
  assert.match(llmsIndex, /Runnable packages — automated-verified/);
  assert.match(llmsIndex, /Concept briefs — not runnable/);
  assert.match(llmsFull, /## Rights/);
  for (const item of blueprints) {
    const markdown = await (await fetch(base + '/blueprint/' + item.id + '.md')).text();
    assert.ok(markdown.startsWith('# ' + item.title), item.id + ' Markdown should have its own title');
    assert.match(markdown, /## Evidence/);
    assert.match(markdown, /## Rights/);
    if (item.evidenceLevel !== "automated-verified") {
      assert.match(markdown, /Concept brief — not a runnable package/);
      assert.match(markdown, /No runnable demo or source package/);
    }
  }

  const demoHtml = await (await fetch(base + '/blueprints/json-workbench/')).text();
  assert.match(demoHtml, /JSON Workbench/);
  const packageManifest = await (await fetch(base + '/blueprints/json-workbench/manifest.json')).json();
  assert.equal(packageManifest.id, 'json-workbench');
  assert.equal(packageManifest.evidence.level, 'automated-verified');

  const devtoolHome = await (await fetch(base + '/blueprints/devtool-launch-kit/')).text();
  assert.match(devtoolHome, /Hookscope/);
  const devtoolQuickstart = await (await fetch(base + '/blueprints/devtool-launch-kit/docs/quickstart.html')).text();
  assert.match(devtoolQuickstart, /first event/);
  const devtoolManifest = await (await fetch(base + '/blueprints/devtool-launch-kit/manifest.json')).json();
  assert.equal(devtoolManifest.id, 'devtool-launch-kit');
  assert.equal(devtoolManifest.evidence.level, 'automated-verified');

  const microHome = await (await fetch(base + '/blueprints/micro-saas-marketing-kit/')).text(); assert.match(microHome, /SignalDesk/);
  const microManifest = await (await fetch(base + '/blueprints/micro-saas-marketing-kit/manifest.json')).json(); assert.equal(microManifest.id, 'micro-saas-marketing-kit');
  const agencyHome = await (await fetch(base + '/blueprints/service-agency-leadgen-kit/')).text(); assert.match(agencyHome, /Northline Studio/);
  const agencyManifest = await (await fetch(base + '/blueprints/service-agency-leadgen-kit/manifest.json')).json(); assert.equal(agencyManifest.id, 'service-agency-leadgen-kit');
  const commerceHome = await (await fetch(base + '/blueprints/commerce-storefront/')).text(); assert.match(commerceHome, /FORMA/);
  const commerceManifest = await (await fetch(base + '/blueprints/commerce-storefront/manifest.json')).json(); assert.equal(commerceManifest.id, 'commerce-storefront'); assert.equal(commerceManifest.evidence.level, 'automated-verified');
  const commerceDetail = await (await fetch(base + '/blueprint/commerce-store/')).text(); assert.match(commerceDetail, /What is—and is not—included/); assert.match(commerceDetail, /Choose a product finish/);
  const operationsHome = await (await fetch(base + '/blueprints/operations-dashboard/')).text(); assert.match(operationsHome, /Northstar Ops/);
  const operationsManifest = await (await fetch(base + '/blueprints/operations-dashboard/manifest.json')).json(); assert.equal(operationsManifest.id, 'operations-dashboard'); assert.equal(operationsManifest.evidence.level, 'automated-verified');
  const operationsDetail = await (await fetch(base + '/blueprint/analytics-dashboard/')).text(); assert.match(operationsDetail, /What is—and is not—included/); assert.match(operationsDetail, /Review the KPI cards/);
  const bookingHome = await (await fetch(base + '/blueprints/appointment-booking/')).text(); assert.match(bookingHome, /Stillpoint/);
  const bookingManifest = await (await fetch(base + '/blueprints/appointment-booking/manifest.json')).json(); assert.equal(bookingManifest.id, 'appointment-booking'); assert.equal(bookingManifest.evidence.level, 'automated-verified');
  const bookingDetail = await (await fetch(base + '/blueprint/local-booking/')).text(); assert.match(bookingDetail, /What is—and is not—included/); assert.match(bookingDetail, /Choose a date from tomorrow onward/);
  const portfolioHome = await (await fetch(base + '/blueprints/creative-portfolio/')).text(); assert.match(portfolioHome, /Aster Studio/);
  const portfolioManifest = await (await fetch(base + '/blueprints/creative-portfolio/manifest.json')).json(); assert.equal(portfolioManifest.id, 'creative-portfolio'); assert.equal(portfolioManifest.evidence.level, 'automated-verified');
  const portfolioDetail = await (await fetch(base + '/blueprint/creator-portfolio/')).text(); assert.match(portfolioDetail, /What is—and is not—included/); assert.match(portfolioDetail, /Filter the six fictional case studies/);
  const configuratorHome = await (await fetch(base + '/blueprints/forma-modular-desk-configurator/')).text(); assert.match(configuratorHome, /Make room for/);
  const configuratorManifest = await (await fetch(base + '/blueprints/forma-modular-desk-configurator/manifest.json')).json();
  assert.equal(configuratorManifest.id, 'forma-modular-desk-configurator'); assert.equal(configuratorManifest.evidence.level, 'automated-verified');
  assert.equal(configuratorManifest.provenance.rights.externalUse, 'not granted');
  const configuratorCore = await (await fetch(base + '/blueprints/forma-modular-desk-configurator/core.js')).text(); assert.match(configuratorCore, /calculatePrice/); assert.match(configuratorCore, /validateConfiguration/);
  const configuratorDetail = await (await fetch(base + '/blueprint/forma-modular-desk-configurator/')).text(); assert.match(configuratorDetail, /Production handoff/);
  const tracepathHome = await (await fetch(base + '/blueprints/tracepath-api-lifecycle-explainer/')).text(); assert.match(tracepathHome, /Follow every request/);
  const tracepathManifest = await (await fetch(base + '/blueprints/tracepath-api-lifecycle-explainer/manifest.json')).json();
  assert.equal(tracepathManifest.id, 'tracepath-api-lifecycle-explainer'); assert.equal(tracepathManifest.evidence.level, 'automated-verified');
  const tracepathDetail = await (await fetch(base + '/blueprint/tracepath-api-lifecycle-explainer/')).text(); assert.match(tracepathDetail, /Production handoff/);

  const registry = await (await fetch(base + '/registry.json')).json();
  assert.equal(registry.name, 'blueprint-atlas');
  assert.equal(registry.items.length, 11)
  const internalDoc = await fetch(base + '/docs/CONTINUITY.md');
  assert.equal(internalDoc.status, 404, 'internal project continuity docs must not be published');

  const missing = await fetch(base + '/missing-route');
  assert.equal(missing.status, 404, 'unknown route should not return a false success');

  const html = await (await fetch(base)).text();
  assert.match(html, /id="blueprint-grid"/);
  assert.match(html, /id="clear-search"/);
  assert.match(html, /id="clear-filters-inline"/);
  assert.match(html, /Best match/);
  assert.match(html, /id="brief-form"/);
  assert.match(html, /quality-section/);
  for (const item of blueprints) {
    const page = await (await fetch(base + `/blueprint/${item.id}/`)).text();
    assert.ok(page.includes(`<title>${item.title.replaceAll("&", "&amp;")} — Blueprint Atlas</title>`), `${item.id} title should be unique`);
    assert.match(page, /name="description"/);
    assert.match(page, /application\/ld\+json/);
    assert.match(page, /implementation-prompt/);
    assert.match(page, /data-copy-link/);
    if (item.evidenceLevel === "automated-verified") {
      assert.match(page, /id="prompt-evidence"/, `${item.id} should expose the packaged prompt fingerprint`);
      assert.match(page, /data-generation-status="not-recorded"/, `${item.id} should disclose its unrecorded generation history`);
      assert.match(page, /not proof that this prompt generated the demo/i, `${item.id} must not infer prompt-to-demo causality from a file hash`);
      assert.match(page, /Was this demo generated from the published prompt\?/);
    } else {
      assert.doesNotMatch(page, /id="prompt-evidence"/, `${item.id} concept must not claim a packaged prompt fingerprint`);
      assert.doesNotMatch(page, /Was this demo generated from the published prompt/, `${item.id} concept must not expose runnable generation provenance`);
    }
    if (item.demoUrl) {
      assert.match(page, /id="live-demo"/, `${item.id} should embed its runnable demo`);
      assert.ok(page.includes(`src="${item.demoUrl}"`), `${item.id} iframe should point to its real demo route`);
      assert.match(page, /detail-taxonomy/);
    }
    if (item.demoWalkthrough) {
      assert.match(page, /id="demo-walkthrough"/, `${item.id} should include a product-specific demo walkthrough`);
      assert.match(page, /id="technical-boundaries"/, `${item.id} should disclose technical boundaries`);
      assert.match(page, /id="quick-start"/);
      assert.match(page, /id="questions"/);
      assert.ok(page.includes(escapeHtml(item.demoWalkthrough[0])), `${item.id} should render its first demo instruction`);
      assert.ok(page.includes(escapeHtml(item.technicalBoundaries[0])), `${item.id} should render its first technical boundary`);
      assert.ok(page.includes(escapeHtml(item.troubleshooting[0])), `${item.id} should render its first troubleshooting answer`);
      assert.ok(page.includes(escapeHtml(item.quickStartSteps[0])), `${item.id} should render its product-specific quick start`);
    }
    const robots = item.evidenceLevel === "automated-verified" ? "index,follow" : "noindex,follow";
    assert.ok(page.includes(`content="${robots}"`), `${item.id} should use ${robots}`);
  }

  if (process.env.SITE_URL) {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text();
    assert.equal((sitemap.match(/<url>/g) || []).length, 14, 'sitemap should contain the homepage, methodology, comparison workspace and eleven verified detail pages');
    assert.ok(sitemap.includes(`${process.env.SITE_URL}/`), 'sitemap should include the homepage');
    assert.ok(sitemap.includes(`${process.env.SITE_URL}/methodology`), 'sitemap should include the public methodology page');
    assert.ok(sitemap.includes(`${process.env.SITE_URL}/compare/`), 'sitemap should include the public buyer comparison page');
    assert.ok(sitemap.includes(process.env.SITE_URL), 'sitemap should use the configured site origin');
    const robots = await (await fetch(base + '/robots.txt')).text();
    assert.ok(robots.includes(`Sitemap: ${process.env.SITE_URL}/sitemap.xml`));
    const home = await (await fetch(base)).text();
    assert.ok(home.includes(`rel="canonical" href="${process.env.SITE_URL}/"`), 'homepage should have a canonical URL');
    const method = await (await fetch(base + '/methodology.html')).text();
    assert.ok(method.includes(`rel="canonical" href="${process.env.SITE_URL}/methodology"`), 'methodology should have a canonical URL');
    const detail = await (await fetch(base + '/blueprint/json-workbench/')).text();
    assert.ok(detail.includes(`rel="canonical" href="${process.env.SITE_URL}/blueprint/json-workbench/"`));
  }

  const methodology = await (await fetch(base + '/methodology.html')).text();
  assert.match(methodology, /EVIDENCE LEVELS/i);
  assert.match(methodology, /Rights and provenance/);
  console.log(`Smoke OK: ${routes.length} routes, ${blueprints.length} SEO detail pages and core page landmarks`);
} finally {
  server.kill('SIGTERM');
}
