import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifyRightsGovernance } from "./rights-approval.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const result = await verifyRightsGovernance(root);
console.log(JSON.stringify({
  status: "valid",
  trustedKeyCount: result.keyring.keys.length,
  revocationCount: result.revocations.records.length,
  revocationRegistrySha256: result.revocationRegistrySha256,
  notice: "An empty trust keyring is intentional until a rights owner is independently identified and their authority is verified out of band."
}, null, 2));
