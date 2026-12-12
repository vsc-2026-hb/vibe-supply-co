// Hemp/COA pages were removed Dec 12, 2026 at the owner's direction, after
// the federal hemp cap took effect Dec 11, 2026 (Public Law 119-37
// Section 781). All certificates, QR codes, and product records were taken
// off the site and deleted from the repository. The list stays empty so the
// old /hemp/<slug> and /coa/<slug> QR addresses render the homepage.

export const HEMP_PRODUCTS = []

export function findHempProduct(prefix, path) {
  return HEMP_PRODUCTS.find((product) => path === `${prefix}/${product.slug}`) ?? null
}
