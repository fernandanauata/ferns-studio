// Stable IDs shared by the package cards and the contact Worker.
export const packageIds = Object.freeze({
  logoAndBrand: "logo-and-brand",
  website: "website",
  websiteAndBrand: "website-and-brand",
})

/** @param {unknown} value */
export function isPackageId(value) {
  return Object.values(packageIds).some((id) => id === value)
}
