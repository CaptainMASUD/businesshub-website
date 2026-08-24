export function getModuleId(title) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const moduleTargets = {
  "erp solutions": "modules",
  "erp system": "modules",
  "crm systems": "CRM",
  "custom crm": "CRM",
  "inventory and pos": "Inventory & POS",
  "inventory pos": "Inventory & POS",
  "inventory & pos": "Inventory & POS",
  "pos system": "Inventory & POS",
  "inventory system": "Inventory & POS",
  "payroll software": "Payroll",
  "hr and payroll": "Payroll",
  "hr & payroll": "Payroll",
  "hr and payroll system": "Payroll",
  "hr & payroll system": "Payroll",
  "accounting solutions": "Accounting",
  "ecommerce system": "Sales",
};

export function getBusinessModuleTargetId(label) {
  const key = String(label || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and");

  const target = moduleTargets[key];

  if (!target) return null;

  return target === "modules" ? "modules" : getModuleId(target);
}

export function getBusinessModuleHref(label) {
  const key = String(label || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and");

  if (
    key === "web development" ||
    key === "website" ||
    key === "websites" ||
    key === "web design" ||
    key === "website design"
  ) {
    return "/website";
  }

  const targetId = getBusinessModuleTargetId(label);

  if (!targetId) return null;

  return `/business-module?module=${targetId}#${targetId}`;
}
