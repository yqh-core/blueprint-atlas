import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { verifyDeployment } from "../scripts/deploy-smoke.mjs";

const html = (title, body = "") => `<!doctype html><html><head><title>${title}</title></head><body>${body}</body></html>`;
const manifest = { id: "json-workbench", evidence: { level: "automated-verified" } };

async function withServer(handler, callback) {
  const server = createServer(handler);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    await callback(`http://127.0.0.1:${address.port}/`);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

test("deployment smoke verifies the homepage, live package, manifest and methodology", async () => {
  await withServer((request, response) => {
    const routes = {
      "/": ["text/html; charset=utf-8", html("Blueprint Atlas", "Build from a better starting point")],
      "/blueprints/json-workbench/": ["text/html; charset=utf-8", html("JSON Workbench — Blueprint Atlas")],
      "/blueprints/json-workbench/manifest.json": ["application/json; charset=utf-8", JSON.stringify(manifest)],
      "/methodology.html": ["text/html; charset=utf-8", html("Build methodology — Blueprint Atlas")]
    };
    const route = routes[request.url];
    if (!route) {
      response.writeHead(404);
      response.end("not found");
      return;
    }
    response.writeHead(200, { "content-type": route[0] });
    response.end(route[1]);
  }, async siteUrl => {
    const checked = await verifyDeployment(siteUrl);
    assert.equal(checked.length, 4);
  });
});

test("deployment smoke rejects an unverified or wrong package manifest", async () => {
  await withServer((request, response) => {
    const routes = {
      "/": ["text/html; charset=utf-8", html("Blueprint Atlas")],
      "/blueprints/json-workbench/": ["text/html; charset=utf-8", html("JSON Workbench")],
      "/blueprints/json-workbench/manifest.json": ["application/json; charset=utf-8", JSON.stringify({ id: "json-workbench", evidence: { level: "built" } })],
      "/methodology.html": ["text/html; charset=utf-8", html("Build methodology")]
    };
    const route = routes[request.url];
    response.writeHead(route ? 200 : 404, route ? { "content-type": route[0] } : {});
    response.end(route ? route[1] : "not found");
  }, async siteUrl => {
    await assert.rejects(verifyDeployment(siteUrl), /failed its content\/evidence assertion/);
  });
});

test("deployment smoke rejects insecure remote HTTP URLs", async () => {
  await assert.rejects(verifyDeployment("http://example.com"), /must use HTTPS/);
});
