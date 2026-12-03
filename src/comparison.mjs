export const MAX_COMPARISON_ITEMS = 3;

const value = (item, field) => {
  const result = field(item);
  return Array.isArray(result) ? result.join("\n") : String(result ?? "");
};

export const comparisonFields = [
  { id: "buyer-fit", label: "Buyer fit", get: item => item.audience + "\nPrimary outcome: " + item.goal },
  { id: "stack", label: "Technology stack", get: item => item.stack },
  { id: "runtime", label: "Runtime and setup", get: item => item.runtime },
  { id: "deliverables", label: "Included deliverables", get: item => item.packageFiles },
  { id: "capabilities", label: "Working capabilities", get: item => item.features },
  { id: "integration", label: "Production integration work", get: item => item.variables },
  { id: "boundaries", label: "Current functional boundaries", get: item => item.technicalBoundaries },
  { id: "evidence", label: "Verification evidence", get: item => item.evidenceNote },
  { id: "rights", label: "Usage rights", get: item => item.licenseStatus + ". " + item.licenseNote }
];

export function comparablePackages(items) {
  return items.filter(item => item.evidenceLevel === "automated-verified" && item.demoUrl && item.sourceUrl);
}

export function buildComparisonMatrix(items, selectedIds) {
  const available = comparablePackages(items);
  const selected = selectedIds.map(id => available.find(item => item.id === id)).filter(Boolean);
  if (selected.length > MAX_COMPARISON_ITEMS) throw new RangeError("Select no more than " + MAX_COMPARISON_ITEMS + " packages.");
  return comparisonFields.map(field => ({
    id: field.id,
    label: field.label,
    values: selected.map(item => ({ id: item.id, title: item.title, value: value(item, field.get) }))
  }));
}
