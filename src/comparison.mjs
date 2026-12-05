export const MAX_COMPARISON_ITEMS = 3;

const asText = value => {
  if (Array.isArray(value)) return value.length ? value.join("\n") : "None declared";
  if (value === undefined || value === null || value === "") return "Not documented";
  return String(value);
};

export const comparisonFields = [
  { group: "Buyer decision", id: "buyer-fit", label: "Best-fit buyer", get: item => item.buyerFit || item.audience },
  { group: "Buyer decision", id: "not-for", label: "When this is not a fit", get: item => item.notFor },
  { group: "Buyer decision", id: "outcome", label: "Primary outcome", get: item => item.goal },
  { group: "Build requirements", id: "stack", label: "Technology stack", get: item => item.stack },
  { group: "Build requirements", id: "runtime", label: "Runtime and setup", get: item => item.runtime },
  { group: "Build requirements", id: "prerequisites", label: "Prerequisites", get: item => item.prerequisites },
  { group: "Build requirements", id: "dependencies", label: "Declared runtime dependencies", get: (item, manifest) => Array.isArray(manifest?.dependencies) ? (manifest.dependencies.length ? manifest.dependencies : "None declared in package manifest") : "Not documented" },
  { group: "Included package", id: "deliverables", label: "Included deliverables", get: item => item.packageFiles },
  { group: "Included package", id: "capabilities", label: "Working capabilities", get: item => item.features },
  { group: "Included package", id: "walkthrough", label: "Guided demo workflow", get: item => item.demoWalkthrough },
  { group: "Production integration", id: "integration-cost-drivers", label: "Main integration cost drivers", get: item => item.integrationCostDrivers },
  { group: "Production integration", id: "integration", label: "Production handoff work", get: item => item.productionHandoff },
  { group: "Production integration", id: "operational-ownership", label: "Ongoing operational ownership", get: item => item.operationalOwnership },
  { group: "Production integration", id: "boundaries", label: "Current functional boundaries", get: item => item.technicalBoundaries },
  { group: "Production integration", id: "data-handling", label: "Data handling", get: (item, manifest) => manifest?.dataHandling || "Not separately documented in manifest" },
  { group: "Evidence and rights", id: "evidence", label: "Verification evidence", get: item => item.evidenceNote },
  { group: "Evidence and rights", id: "rights", label: "Usage rights", get: (item, manifest) => manifest?.commercial?.commercialLicense === "not granted" ? "No external-use licence granted. " + item.licenseNote : item.licenseStatus + ". " + item.licenseNote },
  { group: "Evidence and rights", id: "limitations", label: "Known limitations", get: (item, manifest) => manifest?.limitations || item.risks }
];

export function comparablePackages(items) {
  return items.filter(item => item.evidenceLevel === "automated-verified" && item.demoUrl && item.sourceUrl);
}

export function buildComparisonMatrix(items, selectedIds, manifests = {}) {
  const available = comparablePackages(items);
  const selected = selectedIds.map(id => available.find(item => item.id === id)).filter(Boolean);
  return comparisonFields.map(field => ({
    id: field.id,
    group: field.group,
    label: field.label,
    values: selected.map(item => ({
      id: item.id,
      title: item.title,
      value: asText(field.get(item, manifests[item.id]))
    }))
  }));
}
