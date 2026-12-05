import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const releaseScript = fileURLToPath(new URL("../scripts/validate-release-authorization.mjs", import.meta.url));
const packageIds = [
  "json-workbench",
  "devtool-launch-kit",
  "micro-saas-marketing-kit",
  "service-agency-leadgen-kit",
  "commerce-storefront",
  "operations-dashboard",
  "appointment-booking",
  "creative-portfolio",
  "forma-modular-desk-configurator",
  "tracepath-api-lifecycle-explainer"
];
const validConfig = {
  publisherAttestation: "confirmed",
  externalUse: "granted",
  commercialLicense: "personal",
  manifestLicenseVersion: "1.0.0",
  licenseFileVersion: "1.0.0"
};
const validEnvironment = {
  BLUEPRINT_RELEASE_TAG: "atlas-2026.12.05",
  BLUEPRINT_LICENSE_VERSION: "1.0.0",
  BLUEPRINT_RIGHTS_APPROVAL_REFERENCE: "fixture-rights-approval-2026-12-05"
};

async function runWithFixture(config = {}, environment = {}, count = 10) {
  const cwd = await mkdtemp(path.join(tmpdir(), "blueprint-atlas-release-auth-"));
  try {
    const root = path.join(cwd, "blueprints");
    await mkdir(root, { recursive: true });
    const settings = { ...validConfig, ...config };
    for (const id of packageIds.slice(0, count)) {
      const folder = path.join(root, id);
      await mkdir(folder, { recursive: true });
      await writeFile(path.join(folder, "manifest.json"), JSON.stringify({
        id,
        provenance: {
          source: { publisherAttestation: settings.publisherAttestation },
          rights: { externalUse: settings.externalUse }
        },
        commercial: {
          commercialLicense: settings.commercialLicense,
          licenseVersion: settings.manifestLicenseVersion
        }
      }));
      await writeFile(path.join(folder, "LICENSE.md"), `Blueprint Atlas Licence v${settings.licenseFileVersion}\n`);
    }
    const env = { ...process.env, ...validEnvironment, ...environment };
    return spawnSync(process.execPath, [releaseScript], { cwd, env, encoding: "utf8" });
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

function combinedOutput(result) {
  return (result.stderr || "") + (result.stdout || "");
}

test("release authorization requires an explicit tag, licence version and owner approval reference", async () => {
  const missingTag = await runWithFixture(validConfig, { BLUEPRINT_RELEASE_TAG: "" });
  assert.notEqual(missingTag.status, 0);
  assert.match(combinedOutput(missingTag), /Release tag must be/);

  const missingVersion = await runWithFixture(validConfig, { BLUEPRINT_LICENSE_VERSION: "" });
  assert.notEqual(missingVersion.status, 0);
  assert.match(combinedOutput(missingVersion), /approved, versioned licence is required/);

  const missingApproval = await runWithFixture(validConfig, { BLUEPRINT_RIGHTS_APPROVAL_REFERENCE: "" });
  assert.notEqual(missingApproval.status, 0);
  assert.match(combinedOutput(missingApproval), /rights-owner approval reference is required/);
});

test("release authorization rejects pending publisher authorship", async () => {
  const result = await runWithFixture({ publisherAttestation: "pending" });
  assert.notEqual(result.status, 0);
  assert.match(combinedOutput(result), /publisher authorship attestation is not confirmed/);
});

test("release authorization rejects missing external-use permission", async () => {
  const result = await runWithFixture({ externalUse: "not granted" });
  assert.notEqual(result.status, 0);
  assert.match(combinedOutput(result), /external-use rights are not granted/);
});

test("release authorization rejects an unapproved commercial licence class", async () => {
  const result = await runWithFixture({ commercialLicense: "not granted" });
  assert.notEqual(result.status, 0);
  assert.match(combinedOutput(result), /no approved licence class is declared/);
});

test("release authorization requires matching manifest and bundled licence versions", async () => {
  const manifestMismatch = await runWithFixture({ manifestLicenseVersion: "0.9.0", licenseFileVersion: "0.9.0" });
  assert.notEqual(manifestMismatch.status, 0);
  assert.match(combinedOutput(manifestMismatch), /licence version does not match 1.0.0/);

  const bundledTextMismatch = await runWithFixture({ manifestLicenseVersion: "1.0.0", licenseFileVersion: "0.9.0" });
  assert.notEqual(bundledTextMismatch.status, 0);
  assert.match(combinedOutput(bundledTextMismatch), /bundled LICENSE.md lacks the approved licence version/);
});

test("release authorization rejects an incomplete package set", async () => {
  const result = await runWithFixture(validConfig, {}, 9);
  assert.notEqual(result.status, 0);
  assert.match(combinedOutput(result), /Expected 10 approved runnable packages, found 9/);
});

test("release authorization accepts only a complete, internally consistent ten-package fixture", async () => {
  const result = await runWithFixture(validConfig);
  assert.equal(result.status, 0, combinedOutput(result));
  const output = JSON.parse(result.stdout);
  assert.equal(output.approvedPackageIds.length, 10);
  assert.equal(output.licenseVersion, "1.0.0");
  assert.equal(output.approvalReference, validEnvironment.BLUEPRINT_RIGHTS_APPROVAL_REFERENCE);
});
