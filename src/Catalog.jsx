import { useEffect, useMemo, useState } from 'react'

import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from './catalog'

// Product catalog, built from the Dec 6, 2026 inventory.
// Catalog only: no cart, no checkout, no online ordering.
// Stock is as of Dec 6, 2026, not live, so the section says so.
const PAGE_SIZE = 60

function stockStatus(stock) {
  if (stock <= 0) return 'out'
  if (stock <= 4) return 'low'
  return 'in'
}

function stockLabel(product) {
  const status = stockStatus(product.stock)
  if (status === 'out') return 'Out of stock'
  if (status === 'low') return `Low stock · only ${product.stock} left`
  return 'In stock'
}

function formatPrice(price) {
  if (price === null || price === undefined) return 'Price in store'
  return `$${price.toFixed(2)}`
}

const STATUS_ORDER = { in: 0, low: 1, out: 2 }

export default function Catalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return CATALOG_PRODUCTS
      .filter((product) => {
        if (category && product.category !== category) return false
        if (!needle) return true
        const haystack = [product.name, product.brand, product.category]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        return haystack.includes(needle)
      })
      .sort((a, b) => {
        const byStatus = STATUS_ORDER[stockStatus(a.stock)] - STATUS_ORDER[stockStatus(b.stock)]
        if (byStatus !== 0) return byStatus
        return a.name.localeCompare(b.name)
      })
  }, [query, category])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [query, category])

  const visible = filtered.slice(0, visibleCount); const browsing = Boolean(query.trim() || category); const categoryCounts = CATALOG_PRODUCTS.reduce((counts, product) => { counts[product.category] = (counts[product.category] || 0) + 1; return counts }, {})

  return (
    <section className="catalog" id="catalog" aria-labelledby="catalog-title">
      <div className="section-heading">
        <div className="short-rule" />
        <h2 id="catalog-title">Shop the catalog<span>.</span></h2>
        <p className="catalog__intro">
          Pick a category to browse, or search everything in the shop. Stock as of Dec 6, 2026. In-store only, no online
          ordering. Call <a href="tel:+19412862750">(941) 286-2750</a> to confirm before
          you drive over.
        </p>
      </div>

      <div className="catalog__controls">
        <label className="catalog__field">
          <span>Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Beri Cliq, RAZ, glass, papers…"
            aria-label="Search products"
          />
        </label>
        <label className="catalog__field">
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="">Pick a category</option>
            {CATALOG_CATEGORIES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="catalog__count" role="status" aria-live="polite">
        {!browsing ? 'Pick a category below — ' + CATALOG_PRODUCTS.length + ' products in stock' : filtered.length === CATALOG_PRODUCTS.length
          ? `Showing ${visible.length} of ${CATALOG_PRODUCTS.length} products`
          : `Showing ${visible.length} of ${filtered.length} matching products`}
      </p>

      {browsing && (<button type="button" className="catalog__more" onClick={() => { setCategory(''); setQuery('') }}>← All categories</button>)}{!browsing ? (<div className="catalog__categories" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', margin: '20px 0' }}>{CATALOG_CATEGORIES.filter((name) => categoryCounts[name]).map((name) => (<button key={name} type="button" onClick={() => setCategory(name)} style={{ background: '#071a45', color: '#e8edf5', border: '1px solid rgba(192, 200, 212, 0.35)', borderRadius: '14px', padding: '20px 16px', textAlign: 'left', cursor: 'pointer', font: 'inherit' }}><span style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>{name}</span><span style={{ color: '#ff7a22' }}>{categoryCounts[name]} products</span></button>))}</div>) : visible.length === 0 ? (
        <p className="catalog__empty">
          Nothing matches that search. Try a different word, or call the shop and ask.
        </p>
      ) : (
        <ul className="catalog__grid">
          {visible.map((product) => {
            const status = stockStatus(product.stock)
            return (
              <li key={`${product.category}::${product.name}`} className="catalog__item">
                <h3>{product.name}</h3>
                <p className="catalog__meta">
                  {product.brand ? `${product.brand} · ` : ''}{product.category}
                </p>
                <p className="catalog__price">{formatPrice(product.price)}</p>
                <p className={`catalog__stock catalog__stock--${status}`}>{stockLabel(product)}</p>
              </li>
            )
          })}
        </ul>
      )}

      {browsing && visibleCount < filtered.length && (
        <button
          type="button"
          className="button catalog__more"
          onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
        >
          Show more products
        </button>
      )}
    </section>
  )
}
