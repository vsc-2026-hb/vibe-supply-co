import { useMemo, useState } from 'react'
import { CATALOG_PRODUCTS } from './catalog.js'
import './revamp.css'

const PHONE = '941-286-2750'
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=5260+Duncan+Rd%2C+Punta+Gorda%2C+FL+33982'

export function categoryImage(category = '') {
  const c = category.toLowerCase()
  if (c.includes('beri') || c.includes('cliq')) return '/assets/beri-cliq-alaskan-mint.jpg'
  if (c.includes('vape') || c.includes('disposable') || c.includes('pod') || c.includes('battery')) return '/assets/VibeVapes.png'
  if (c.includes('glass') || c.includes('bong') || c.includes('pipe') || c.includes('dab')) return '/products/glass-case.jpg'
  if (c.includes('squish') || c.includes('dumpling') || c.includes('toy') || c.includes('plush')) return '/products/dumpling-squishies.jpg'
  if (c.includes('grinder')) return '/products/grinders.jpg'
  if (c.includes('drink') || c.includes('soda') || c.includes('energy')) return '/products/drinks.jpg'
  if (c.includes('paper') || c.includes('wrap') || c.includes('cone') || c.includes('rolling')) return '/products/papers.jpg'
  if (c.includes('lighter') || c.includes('torch')) return '/products/lighters.jpg'
  if (c.includes('tumbler') || c.includes('merch') || c.includes('apparel') || c.includes('hat')) return '/products/tumbler-40oz.jpg'
  if (c.includes('gumm') || c.includes('edible') || c.includes('thc') || c.includes('delta') || c.includes('hemp')) return '/products/thc-gummies.jpg'
  if (c.includes('candy') || c.includes('snack')) return '/products/drinks.jpg'
  return '/assets/product-rail.jpg'
}

export function DealBar() {
return(
  <div
    className="rv-dealbar">{DEAL_BANNER}</div>)
}

function goSearch(q) {
  window.dispatchEvent(new CustomEvent('vibe-search', { detail: q }))
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
}

export function StickyHeader() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return []
    return CATALOG_PRODUCTS.filter((p) => [p.name, p.brand, p.category].join(' ').toLowerCase().includes(needle)).slice(0, 8)
  }, [q])
  return (
    <header className="rv-header">
      <a className="rv-brand" href="/" aria-label="Vibe Smoke and Supply Co. home">
        <img src="/assets/vibe-logo.png" alt="" />
        <span>Vibe Smoke &amp; Supply Co.</span>
      </a>
      <form className="rv-search" role="search" onSubmit={(e) => { e.preventDefault(); setOpen(false); goSearch(q) }}>
        <label className="rv-sr" htmlFor="rv-search-input">Search all products</label>
        <input id="rv-search-input" type="search" placeholder="Search products in the shop…" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true) }} onFocus={() => setOpen(true)} />
        <button type="submit" aria-label="Search">Search</button>
        {open && results.length > 0 && (
          <ul className="rv-suggest">
            {results.map((p) => (
              <li key={p.name + p.category}>
                <button type="button" onClick={() => { setQ(p.name); setOpen(false); goSearch(p.name) }}>
                  <img src={categoryImage(p.category)} alt="" loading="lazy" />
                  <span><strong>{p.name}</strong><small>{p.category}</small></span>
                  <span className="rv-suggest-price">${Number(p.price).toFixed(2)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>
      <div className="rv-header-actions">
        <a className="rv-call" href={'tel:' + PHONE.replace(/-/g, '')}>Call {PHONE}</a>
        <a className="rv-directions" href={DIRECTIONS} target="_blank" rel="noreferrer">Directions</a>
        <span className="rv-hours">Mon–Sat 12–9pm · Sun 12–6pm</span>
      </div>
    </header>
  )
}

export function RevampHero() {
  return (
    <section className="rv-hero">
      <div className="rv-hero-text">
        <p className="rv-kicker">Vibe Smoke &amp; Supply Co. · Punta Gorda, FL</p>
        <h1>A deal can and will be reached</h1>
        <p className="rv-sub">Welcome in, neighbor. Classy shop, hillbilly welcome — come say hi to Hillbilly, Peanut, and the crew.&#32;{TRUST_DEAL}.</p>
        <p className="rv-meta">Mon–Sat 12–9pm · Sun 12–6pm<br />5260 Duncan Rd, Punta Gorda, FL</p>
        <div className="rv-hero-actions">
          <a className="rv-btn rv-btn-orange" href={'tel:' + PHONE.replace(/-/g, '')}>Call {PHONE}</a>
          <a className="rv-btn rv-btn-silver" href={DIRECTIONS} target="_blank" rel="noreferrer">Get directions</a>
          <a className="rv-btn rv-btn-ghost" href="#catalog">Shop categories</a>
        </div>
        <div className="rv-badges"><span>★ 5.0 rated</span><span>Veteran owned</span><span>21+ with valid ID</span></div>
      </div>
      <img className="rv-hero-img" src="/assets/shop-interior.jpg" alt="Inside Vibe Smoke and Supply Co." />
    </section>
  )
}

export function TrustStrip() {
  return (
    <section className="rv-trust" aria-label="Why neighbors shop at Vibe">
      <div><strong>★★★★★ 5.0</strong><span>Word around town</span></div>
      <div><strong>Veteran owned</strong><span>Proudly local in Punta Gorda</span></div>
      <div><strong>Peanut</strong><span>Our shop dog and best salesperson</span></div>
      <div><strong>Neighborly welcome</strong><span>{TRUST_DEAL}</span></div>
    </section>
  )
}

export function MobileCallBar() {
  return (
    <nav className="rv-mobilebar" aria-label="Quick actions">
      <a href="#catalog">Shop</a>
      <a href="#reviews">Reviews</a>
      <a href={'tel:' + PHONE.replace(/-/g, '')}>Call</a>
      <a href={DIRECTIONS} target="_blank" rel="noreferrer">Directions</a>
    </nav>
  )
}
const DEAL_BANNER = 'Peanut Approved, Bishop Blamed — a deal can and will be reached. Be sure to ask for Hillbilly for his old fashioned barter.'
const HERO_SUB = 'Family-owned in the heart of Punta Gorda — come say hi to Hillbilly, Peanut, and the crew. Be sure to ask for Hillbilly for his old fashioned barter.'
const TRUST_DEAL = 'Be sure to ask for Hillbilly for his old fashioned barter'
