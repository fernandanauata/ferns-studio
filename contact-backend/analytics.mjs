import { isPackageId } from "../src/data/package-ids.mjs"

export function recordEvent(dataset, name, packageId) {
  if (!dataset) return false
  const selected = isPackageId(packageId) ? packageId : ""
  try {
    dataset.writeDataPoint({
      blobs: [name, selected, "/", selected ? "packages" : "", "contact-form"],
    })
    return true
  } catch {
    // Analytics is best effort and must never affect inquiry delivery.
    return false
  }
}
