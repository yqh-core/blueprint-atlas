import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
const tag = process.env.BLUEPRINT_RELEASE_TAG || "";
const licenseVersion = process.env.BLUEPRINT_LICENSE_VERSION || "";
const approvalReference = process.env.BLUEPRINT_RIGHTS_APPROVAL_REFERENCE || "";
if (!/^atlas-\d{4}\.\d{2}\.\d{2}(?:-[a-z0-9.-]+)?$/.test(tag)) throw new Error("Release tag must be atlas-YYYY.MM.DD with an optional lowercase prerelease suffix.");
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(licenseVersion)) throw new Error("An approved, versioned licence is required.");
if (!approvalReference.trim()) throw new Error("A rights-owner approval reference is required.");
const root = path.resolve("blueprints");
const dirs = (await readdir(root, { withFileTypes: true })).filter(entry => entry.isDirectory());
const packages = [];
for (const dir of dirs) {
  const file = path.join(root, dir.name, "manifest.json");
  let manifest;
  try { manifest = JSON.parse(await readFile(file, "utf8")); } catch { continue; }
  if (manifest.id !== dir.name) throw new Error("Package identity mismatch: " + dir.name);
  if (manifest.provenance?.source?.publisherAttestation !== "confirmed") throw new Error(dir.name + ": publisher authorship attestation is not confirmed.");
  if (manifest.provenance?.rights?.externalUse !== "granted") throw new Error(dir.name + ": external-use rights are not granted.");
  if (!manifest.commercial || !["personal", "commercial", "client", "agency", "custom"].includes(manifest.commercial.commercialLicense)) throw new Error(dir.name + ": no approved licence class is declared.");
  if (manifest.commercial.licenseVersion !== licenseVersion) throw new Error(dir.name + ": licence version does not match " + licenseVersion);
  const licenseText = await readFile(path.join(root, dir.name, "LICENSE.md"), "utf8");
  if (!licenseText.includes("Blueprint Atlas Licence v" + licenseVersion) && !licenseText.includes("Blueprint Atlas License v" + licenseVersion)) throw new Error(dir.name + ": bundled LICENSE.md lacks the approved licence version.");
  packages.push(manifest.id);
}
if (packages.length !== 10) throw new Error("Expected 10 approved runnable packages, found " + packages.length);
console.log(JSON.stringify({ releaseTag: tag, licenseVersion, approvalReference, approvedPackageIds: packages }, null, 2));
