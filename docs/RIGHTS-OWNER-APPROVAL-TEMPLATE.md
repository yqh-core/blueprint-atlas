# Rights-owner approval record — template only

**Status: TEMPLATE ONLY. This file does not approve any package and must not be used as a release reference.**

A real record may be created under `rights/approvals/<approval-id>.json` only after the legal rights owner (or a documented authorised representative) has reviewed and explicitly approved the exact scope. Do not copy this template into that folder as an `approved` record without a genuine decision and supporting evidence.

The machine-readable contract is `schemas/rights-owner-approval.schema.v1.json`. The release validator verifies every fingerprint against the current repository inventories and manifests.

The approval must identify the legal rights owner, the basis on which the approver may grant rights, and a durable reference to the underlying signed approval/resolution. The repository record is an audit reference; it is **not** itself a cryptographic signature and CI cannot independently determine legal authority.

The record is bound to the exact source commit and Git tree; SHA-256 of the ordered source-file inventory; exactly ten package IDs and per-package external-use/licence class; root repository licence; all ten package licence file Git blob IDs; and all shared media Git blob IDs. Any source, licence, entitlement or shared-asset change invalidates the binding and requires a new approval record.

No actual approval JSON currently exists in this repository. All ten products remain All Rights Reserved, publisher attestation pending, and external/commercial rights not granted.
