import { useEffect, useMemo, useState } from 'react'
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from './catalog'
import { categoryImage } from './Revamp.jsx'

const PAGE_SIZE = 60

function stockStatus(stock) {
  if (stock <= 0) return 'out'
  if (stock <= 4) return 'low'
  return 'in'
}
function stockLabel(product) {
  const status = stockStatus(product.stock)
  if (status === 'out') return 'Out of stock'
  if (status === 'low') return 'Low stock · only ' + product.stock + ' left'
  return 'In stock'
}
function formatPrice(price) {
  if (price === null || price === undefined) return 'Price in store'
  return '$' + Number(price).toFixed(2)
}
const STATUS_ORDER = { in: 0, low: 1, out: 2 }

export default function Catalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => { setVisibleCount(PAGE_SIZE) }, [query, category])
  useEffect(() => {
    const onSearch = (e) => { setCategory(''); setQuery(String(e.detail || '')) }
    window.addEventListener('vibe-search', onSearch)
    return () => window.removeEventListener('vibe-search', onSearch)
  }, [])

  const categoryCounts = useMemo(() => CATALOG_PRODUCTS.reduce((counts, p) => { counts[p.category] = (counts[p.category] || 0) + 1; return counts }, {}), [])
  const sortedCategories = useMemo(() => CATALOG_CATEGORIES.filter((name) => categoryCounts[name]).sort((a, b) => categoryCounts[b] - categoryCounts[a]), [categoryCounts])
  const tileCategories = showAll ? sortedCategories : sortedCategories.slice(0, 8)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return CATALOG_PRODUCTS.filter((product) => {
      if (category && product.category !== category) return false
      if (!needle) return true
      return [product.name, product.brand, product.category].join(' ').toLowerCase().includes(needle)
    }).sort((a, b) => STATUS_ORDER[stockStatus(a.stock)] - STATUS_ORDER[stockStatus(b.stock)] || a.name.localeCompare(b.name))
  }, [query, category])

  const visible = filtered.slice(0, visibleCount)
  const browsing = Boolean(query.trim() || category)

  return (
    <section className="catalog" id="catalog">
      <div className="catalog__head">
        <p className="eyebrow">In the shop</p>
        <h2>Shop by category</h2>
        <p>Pick a category to browse, or search everything in the shop. Stock as of Dec 6, 2026. In-store only — catalog only, no checkout.</p>
      </div>
      <div className="catalog__controls">
        <label>Search products<input type="search" placeholder="Search 520 products…" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">Pick a category</option>{sortedCategories.map((name) => <option key={name} value={name}>{name}</option>)}</select></label>
      </div>
      <p className="catalog__count">{!browsing ? 'Pick a category below — ' + CATALOG_PRODUCTS.length + ' products in stock' : 'Showing ' + visible.length + ' of ' + filtered.length + ' matching products'}</p>
      {browsing && <button type="button" className="catalog__more" onClick={() => { setCategory(''); setQuery('') }}>← All categories</button>}
      {!browsing ? (
        <>
          <div className="rv-tiles">
            {tileCategories.map((name) => (
              <button key={name} type="button" className="rv-tile" onClick={() => setCategory(name)}>
                <img src={categoryImage(name)} alt="" loading="lazy" />
                <span>{name}</span>
                <small>{categoryCounts[name]} products</small>
              </button>
            ))}
          </div>
          <button type="button" className="catalog__more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? 'Show top categories' : 'All categories (' + sortedCategories.length + ')'}</button>
        </>
      ) : visible.length === 0 ? (
        <p className="catalog__empty">Nothing matches that yet — call the shop at 941-286-2750 and we will track it down.</p>
      ) : (
        <ul className="catalog__grid">
          {visible.map((product) => (
            <li className="catalog__card" key={product.name + product.category}>
              <img className="rv-card-img" src={categoryImage(product.category)} alt="" loading="lazy" />
              {stockStatus(product.stock) === 'low' ? <span className="rv-badge">Low stock</span> : Number(product.price) <= 5 ? <span className="rv-badge">Deal</span> : null}
              <h3>{product.name}</h3>
              <p className="catalog__brand">{product.brand} · {product.category}</p>
              <p className="catalog__price">{formatPrice(product.price)}</p>
              <p className="catalog__stock">{stockLabel(product)}</p>
              <p className="rv-card-foot">In shop today — come flip for your price.</p>
            </li>
          ))}
        </ul>
      )}
      {browsing && visibleCount < filtered.length && <button type="button" className="catalog__more" onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}>Show more products</button>}
    </section>
  )
}
