import { useEffect, useRef, useState } from 'react'

import { StoreDirections } from './StoreLocatorMap'
import ShopUpdates, { DailyBanner, OctoberMerchOffer } from './ShopUpdates'
import { STORE_HOURS, getStoreStatus } from './storeHours'
import { MAPS_URL, STORE } from './storeLocation'
import HempPages from './HempPages'
import AgeGate from './AgeGate'
import Catalog from './Catalog'; import Reviews from './Reviews'; import { DealBar, StickyHeader, RevampHero, TrustStrip, MobileCallBar } from './Revamp.jsx'
import { findHempProduct } from './hempProducts'

const tumblers = [
  { name: 'Mint', src: '/products/vibe-tumbler-mint.jpg' },
  { name: 'Cream', src: '/products/vibe-tumbler-cream.jpg' },
  { name: 'Hot Pink', src: '/products/vibe-tumbler-hot-pink.jpg' },
  { name: 'Charcoal', src: '/products/vibe-tumbler-charcoal.jpg' },
]

const products = [
  { name: 'Vape', detail: 'Devices, e-liquids & more', position: '0%' },
  { name: 'Smoke', detail: 'Glass, papers & essentials', position: '33.333%' },
  { name: 'Accessories', detail: 'Tools, cases & cleanup', position: '66.666%' },
]

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg
      className={`arrow arrow--${direction}`}
      viewBox="0 0 28 16"
      aria-hidden="true"
    >
      <path d="M1 8h24M18 1l7 7-7 7" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg className="pin-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

function FoodTruckIcon() {
  return (
    <svg className="collab-icon" viewBox="0 0 64 48" aria-hidden="true">
      <path d="M5 8h35v27H5zM40 18h10l9 10v7H40zM12 15h20v11H12z" />
      <circle cx="17" cy="38" r="5" />
      <circle cx="49" cy="38" r="5" />
      <path d="M45 23h6l4 5H45z" />
    </svg>
  )
}

function PopUpIcon() {
  return (
    <svg className="collab-icon" viewBox="0 0 64 48" aria-hidden="true">
      <path d="M8 18h48L48 7H16zM12 18v24M52 18v24M8 42h48" />
      <path d="M20 18v8M32 18v8M44 18v8M18 42V29h28v13" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg className="value-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 40S7 30 7 17a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 13-17 23-17 23Z" />
    </svg>
  )
}

function HandshakeIcon() {
  return (
    <svg className="value-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d="m8 19 8-8 8 4 8-4 8 8M12 23l10 10a4 4 0 0 0 6 0l8-8M18 29l-4 4M23 34l-3 3M30 30l4 4" />
    </svg>
  )
}

function Wordmark({ footer = false, href = '#top' }) {
  return (
    <a className={`wordmark ${footer ? 'wordmark--footer' : ''}`} href={href} aria-label="Vibe Smoke and Supply Co home">
      <img
        src="/assets/vibe-logo.png"
        alt=""
        aria-hidden="true"
        decoding="async"
        loading={footer ? 'lazy' : 'eager'}
      />
    </a>
  )
}

function Header({ innerPage = false }) {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        closeMenu()
        event.currentTarget.querySelector('.menu-toggle')?.focus()
      }
    }}>
      <Wordmark href={innerPage ? '/' : '#top'} />
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
        <span className="sr-only">Toggle navigation</span>
      </button>
      <nav id="site-nav" className={`site-nav ${open ? 'site-nav--open' : ''}`} aria-label="Main navigation">
        <a href={innerPage ? '/#shop' : '#shop'} onClick={closeMenu}>The Shop</a>
        <a href={innerPage ? '/#in-store' : '#in-store'} onClick={closeMenu}>What&apos;s In Store</a>
        <a href={innerPage ? '/#catalog' : '#catalog'} onClick={closeMenu}>Catalog</a>
        <a href="/letter/" onClick={closeMenu}>The Letter</a>
        <a href={innerPage ? '/#little-finds' : '#little-finds'} onClick={closeMenu}>Little Finds</a>
        <a href={innerPage ? '/#visit' : '#visit'} onClick={closeMenu}>Visit</a>
        <a href="/collaborate/" onClick={closeMenu}>Collaborate</a>
        <a href="/support/" onClick={closeMenu}>Support</a>
      </nav>
      <a className="now-open-link" href={innerPage ? '/#visit' : '#visit'}>Now Open</a>
    </header>
  )
}

function MobileNavigation({ innerPage = false }) {
  const [active, setActive] = useState(innerPage ? '' : 'top')

  useEffect(() => {
    if (innerPage) return
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
      if (visible.length) {
        const id = visible[0].target.id
        setActive(id === 'little-finds' || id === 'visit' ? id : 'top')
      }
    }, { rootMargin: '-10% 0px -55% 0px', threshold: 0 })
    for (const id of ['top', 'little-finds', 'shop', 'in-store', 'tumblers', 'visit']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [innerPage])

  const items = [
    { id: 'top', label: 'Home', path: 'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9' },
    { id: 'little-finds', label: 'Finds', path: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C7 8 5 6 6 4c2-3 6 1 6 4Zm0 0c5 0 7-2 6-4-2-3-6 1-6 4Z' },
    { id: 'visit', label: 'Visit', path: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' },
    { id: 'call', label: 'Call', path: 'm7 3 3 5-3 2c1 3 4 6 7 7l2-3 5 3c-1 5-5 5-9 3C6 17 2 11 3 6c0-2 2-3 4-3Z' },
  ]

  return (
    <nav className="mobile-nav" aria-label="Quick navigation">
      {items.map(({ id, label, path }) => (
        <a
          key={id}
          href={id === 'call' ? 'tel:+19412862750' : `${innerPage ? '/' : ''}#${id}`}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => { if (id !== 'call') setActive(id) }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}

function HeroStoreDetails() {
  return (
    <aside className="hero-store-details" id="visit" aria-label="Store address, contact, and hours">
      <div className="hero-store-details__content">
        <address>
          <a className="hero-store-details__address" href={MAPS_URL} target="_blank" rel="noreferrer">
            <PinIcon />
            <span>{STORE.address1}<br />{STORE.address2}</span>
          </a>
          <a href="tel:+19412862750">(941) 286-2750</a>
          <a href="mailto:vibesupplypg@gmail.com">vibesupplypg@gmail.com</a>
        </address>
        <Hours variant="hero" />
        <StoreDirections compact />
      </div>
    </aside>
  )
}

function Hero() {
  return (
    <section className="hero">
      
      <StoreStatus />
      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__headline">
            <h1 aria-label="Punta Gorda's new vibe.">
              <span className="hero__line">
                <span className="hero__word hero__word--navy">Punta</span>
                <span className="hero__word hero__word--navy">Gorda&apos;s</span>
              </span>
              <span className="hero__line">
                <span className="hero__word hero__word--orange">New</span>
                <span className="hero__word hero__word--aqua">Vibe.</span>
              </span>
            </h1>
            <div className="short-rule" />
          </div>
          <HeroStoreDetails />
          <p>Smoke, vape, and everyday essentials—curated for the coast. Open seven days a week.</p>
          <div className="hero__actions">
            <a className="button button--coral" href="tel: +19412862750">Call (941) 286-2750</a>
            <a className="text-link text-link--aqua" href="#visit">
              Plan your visit <ArrowIcon />
            </a>
          </div>
          <small>For adults 21+ only.</small>
        </div>
        <figure className="hero__media">
          <img src="/assets/shop-interior.jpg" alt="Warmly lit modern shop interior at blue hour" />
        </figure>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="story" id="shop">
      <div className="story__copy reveal">
        <div className="short-rule" />
        <h2>Built for locals.<br />Stocked right.</h2>
        <p>
          A clean, comfortable shop with a considered mix of smoke, vape, and everyday essentials.
          Friendly help, no pressure, and a lineup worth coming back for.
        </p>
        <a className="text-link text-link--coral" href="#in-store">
          Meet the new shop <ArrowIcon />
        </a>
      </div>
      <figure className="story__media reveal reveal--delay">
        <img src="/assets/shop-exterior.jpg" alt="A modern neighborhood storefront in Punta Gorda at dusk" />
      </figure>
    </section>
  )
}

function ProductRail() {
  return (
    <section className="assortment" id="in-store">
      <div className="section-heading reveal">
        <div className="short-rule" />
        <h2>Your essentials, all in one stop<span>.</span></h2>
      </div>
      <div className="product-rail reveal reveal--delay">
        <img className="product-rail__image" src="/assets/product-rail.jpg" alt="Vape, smoke, accessory, and everyday essentials arranged on a dark tabletop" />
        <div className="product-rail__labels">
          {products.map((product) => (
            <article className="product-category" key={product.name}>
              <h3>{product.name}</h3>
              <p>{product.detail}</p>
              <div
                className="product-category__mobile-image"
                style={{ '--position': product.position }}
                role="img"
                aria-label={`${product.name} assortment`}
              />
            </article>
          ))}
        </div>
      </div>
      <a className="button button--outline" href="#visit">
        Come see us <ArrowIcon />
      </a>
    </section>
  )
}

function Tumblers() {
  return (
    <section className="tumblers" id="tumblers">
      <div className="tumblers__feature">
        <div className="tumblers__copy reveal">
          <div className="short-rule" />
          <h2>Carry the vibe<span>.</span></h2>
          <p>
            Vibe tumblers in four standout colors. Pick your favorite in store while supplies last.
          </p>
          <OctoberMerchOffer />
          <a className="button button--coral" href="#visit">Find them in store</a>
        </div>
        <figure className="tumblers__group reveal reveal--delay">
          <img
            src="/products/vibe-tumblers-nightlife-background.jpg"
            alt="Mint, cream, hot pink, and charcoal Vibe Smoke and Supply Co tumblers"
            loading="lazy"
          />
        </figure>
      </div>
      <div className="tumblers__rail" aria-label="Vibe tumbler colors">
        {tumblers.map((tumbler) => (
          <figure className="tumbler reveal" key={tumbler.name}>
            <img src={tumbler.src} alt={`${tumbler.name} Vibe tumbler`} loading="lazy" />
            <figcaption>
              <strong>{tumbler.name}</strong>
              <span>Available in store</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function CollaborationTeaser() {
  return (
    <section className="home-collab" aria-labelledby="home-collab-title">
      <div className="home-collab__copy reveal">
        <h2 id="home-collab-title">Bring your business. Meet the neighborhood.</h2>
        <p>Run a food truck or pop-up shop? We&apos;re teaming up with local vendors for Vibe events in Punta Gorda.</p>
        <a className="home-collab__cta" href="/collaborate/">
          Collaborate with us <ArrowIcon />
        </a>
        <p className="home-collab__types">Food trucks · Makers · Pop-up shops</p>
      </div>
      <figure className="home-collab__media reveal reveal--delay">
        <img
          src="/assets/vendor-collaboration-event.jpg"
          alt="Coral food truck and aqua pop-up canopy at a welcoming Punta Gorda evening event"
          loading="lazy"
        />
      </figure>
    </section>
  )
}

function StoreStatus() {
  const [status, setStatus] = useState(getStoreStatus)
  const [tabVisible, setTabVisible] = useState(false)
  const inlineStatus = useRef(null)

  useEffect(() => {
    const refresh = () => setStatus(getStoreStatus())
    const timer = window.setInterval(refresh, 60000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  useEffect(() => {
    let idleTimer
    const onScroll = () => {
      setTabVisible(false)
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        const bannerBottom = document.querySelector('.daily-banner')?.getBoundingClientRect().bottom ?? 0
        setTabVisible((inlineStatus.current?.getBoundingClientRect().bottom ?? Infinity) < bannerBottom)
      }, 350)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.clearTimeout(idleTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div ref={inlineStatus} className={`store-status store-status--hero ${status.isOpen ? 'store-status--open' : 'store-status--closed'}`}>
        <p className="store-status__headline">{status.headline}</p>
        <p className="store-status__detail" role="status">{status.detail}</p>
      </div>
      <a
        className={`store-status-tab${tabVisible ? ' store-status-tab--visible' : ''}`}
        href="#visit"
        aria-hidden={!tabVisible}
        tabIndex={tabVisible ? 0 : -1}
      >
        <strong>{status.headline}</strong>
        <span className="sr-only">{status.detail}</span>
      </a>
    </>
  )
}

function Hours({ variant = '' }) {
  return (
    <dl className={`hours ${variant ? `hours--${variant}` : ''}`.trim()}>
      {STORE_HOURS.map(({ days, time }) => (
        <div className="hours__row" key={days}>
          <dt>{days}</dt>
          <dd>{time}</dd>
        </div>
      ))}
    </dl>
  )
}

function FooterSignup() {
  return (
    <section className="footer-signup" aria-labelledby="footer-signup-title">
      <div className="updates" id="updates">
        <h2 id="footer-signup-title">In the loop <ArrowIcon /></h2>
        <div className="updates__join">
          <a className="button button--coral" href="mailto:vibesupplypg@gmail.com?subject=Add%20me%20to%20Vibe%20updates">
            Email us to join
          </a>
          <p>New drops, pop-up events, and the occasional deal.</p>
        </div>
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section className="visit visit--summary">
      <div className="visit__grid">
        <div className="visit__date reveal">
          <h2>Pull up today.</h2>
          <p>Open seven days a week in Punta Gorda, Florida. Bring your ID—this shop is for adults 21+.</p>
          <address className="visit__contact">
            <a href={MAPS_URL} target="_blank" rel="noreferrer">
              5260 Duncan Rd, Unit 3<br />Punta Gorda, FL 33982
            </a>
            <a href="tel:+19412862750">(941) 286-2750</a>
            <a href="mailto:vibesupplypg@gmail.com">vibesupplypg@gmail.com</a>
          </address>
        </div>
        <figure className="visit__strip">
          <img src="/assets/shop-exterior.jpg" alt="Warm shop windows glowing at blue hour" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}

function Footer({ innerPage = false }) {
  return (
    <footer className="site-footer">
      <FooterSignup />
      <div className="footer">
        <div className="footer__brand">
          <Wordmark footer href={innerPage ? '/' : '#top'} />
          <strong>Veteran owned. Punta Gorda proud.</strong>
          <p>Adults 21+ only. Please enjoy responsibly.</p>
        </div>
        <div className="footer__links">
          <nav aria-label="Footer navigation">
            <a href={innerPage ? '/#shop' : '#shop'}>The Shop</a>
            <a href={innerPage ? '/#in-store' : '#in-store'}>What&apos;s In Store</a>
            <a href={innerPage ? '/#catalog' : '#catalog'}>Catalog</a>
            <a href={innerPage ? '/#visit' : '#visit'}>Visit</a>
            <a href="/collaborate/">Collaborate</a>
            <a href="/support/">Support</a>
          </nav>
          <address className="footer__nap">
            <a className="footer__location" href={MAPS_URL} target="_blank" rel="noreferrer">
              <PinIcon />
              <span>5260 Duncan Rd, Unit 3<br />Punta Gorda, FL 33982</span>
            </a>
            <a href="tel: +19412862750">(941) 286-2750</a>
            <a href="mailto:vibesupplypg@gmail.com">vibesupplypg@gmail.com</a>
            <Hours variant="footer" />
            <p className="footer__after-hours">
              After hours or in an emergency, call <a href="tel:+19415004112">(941) 500-4112</a>.
            </p>
          </address>
          <p className="footer__copyright">© 2026 Vibe Smoke &amp; Supply Co.</p>
        </div>
      </div>
    </footer>
  )
}

function CollaboratePage() {
  const [vendorType, setVendorType] = useState('food-truck')
  const [emailOpened, setEmailOpened] = useState(false)

  function handleVendorSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const field = (name) => String(form.get(name) || '').trim() || 'Not provided'
    const typeLabel = vendorType === 'food-truck' ? 'Food truck' : 'Pop-up shop'
    const subject = `New ${typeLabel.toLowerCase()} request — ${field('businessName')}`
    const body = [
      `Collaboration type: ${typeLabel}`,
      `Business name: ${field('businessName')}`,
      `Contact name: ${field('contactName')}`,
      `Email: ${field('email')}`,
      `Phone: ${field('phone')}`,
      `Website or social: ${field('websiteOrSocial')}`,
      `Preferred date: ${field('preferredDate')}`,
      '',
      'What they serve or sell:',
      field('offering'),
      '',
      'Setup size and power needs:',
      field('setupNeeds'),
      '',
      'Anything else:',
      field('notes'),
    ].join('\r\n')

    window.location.href = `mailto:vibesupplypg@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setEmailOpened(true)
  }

  return (
    <>
      <a className="skip-link" href="#collaborate-content">Skip to collaboration request</a>
      <main id="collaborate-content">
        <section className="collaborate-page" id="top">
          <Header innerPage />
          <section className="collab-hero">
            <div className="collab-hero__copy reveal">
              <h1><span>Bring</span><span>Your vibe.</span></h1>
              <p>Food trucks, makers, and pop-up shops—let&apos;s build something good together in Punta Gorda.</p>
              <a className="button button--coral" href="#vendor-request">Request a spot</a>
            </div>
            <figure className="collab-hero__media reveal reveal--delay">
              <img
                src="/assets/vendor-collaboration-event.jpg"
                alt="Coral food truck and aqua pop-up canopy at a welcoming Punta Gorda evening event"
              />
            </figure>
          </section>

          <section className="collab-paths" aria-labelledby="collab-paths-title">
            <h2 className="sr-only" id="collab-paths-title">Ways to collaborate</h2>
            <article className="collab-path reveal">
              <div className="collab-path__icon collab-path__icon--coral"><FoodTruckIcon /></div>
              <div>
                <h3>Food trucks</h3>
                <p>Bring the menu and the energy. We&apos;ll coordinate space, timing, and event details with you.</p>
                <a href="#vendor-request" onClick={() => setVendorType('food-truck')}>Request a food truck spot <ArrowIcon /></a>
              </div>
            </article>
            <article className="collab-path reveal reveal--delay">
              <div className="collab-path__icon collab-path__icon--aqua"><PopUpIcon /></div>
              <div>
                <h3>Pop-up shops</h3>
                <p>Makers, artists, and local brands are welcome. Tell us what you sell and what your setup needs.</p>
                <a href="#vendor-request" onClick={() => setVendorType('pop-up')}>Request a pop-up spot <ArrowIcon /></a>
              </div>
            </article>
          </section>

          <section className="vendor-request" id="vendor-request" aria-labelledby="vendor-request-title">
            <div className="vendor-form-card">
              <h2 id="vendor-request-title">Tell us what you bring.</h2>
              <form onSubmit={handleVendorSubmit}>
                <fieldset className="vendor-type-fieldset">
                  <legend>Collaboration type <span aria-hidden="true">*</span></legend>
                  <div className="vendor-type-options">
                    <label className={`vendor-type-option vendor-type-option--truck ${vendorType === 'food-truck' ? 'vendor-type-option--selected' : ''}`}>
                      <input
                        type="radio"
                        name="collaborationType"
                        value="food-truck"
                        checked={vendorType === 'food-truck'}
                        onChange={(event) => setVendorType(event.target.value)}
                      />
                      <FoodTruckIcon />
                      <span>Food truck</span>
                    </label>
                    <label className={`vendor-type-option vendor-type-option--popup ${vendorType === 'pop-up' ? 'vendor-type-option--selected' : ''}`}>
                      <input
                        type="radio"
                        name="collaborationType"
                        value="pop-up"
                        checked={vendorType === 'pop-up'}
                        onChange={(event) => setVendorType(event.target.value)}
                      />
                      <PopUpIcon />
                      <span>Pop-up shop</span>
                    </label>
                  </div>
                </fieldset>

                <div className="vendor-form-grid">
                  <label className="vendor-field vendor-field--wide">
                    <span>Business name <b aria-hidden="true">*</b></span>
                    <input name="businessName" type="text" autoComplete="organization" maxLength="120" required />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>Contact name <b aria-hidden="true">*</b></span>
                    <input name="contactName" type="text" autoComplete="name" maxLength="120" required />
                  </label>
                  <label className="vendor-field">
                    <span>Email <b aria-hidden="true">*</b></span>
                    <input name="email" type="email" autoComplete="email" maxLength="254" required />
                  </label>
                  <label className="vendor-field">
                    <span>Phone <b aria-hidden="true">*</b></span>
                    <input name="phone" type="tel" autoComplete="tel" maxLength="40" required />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>Website or social</span>
                    <input name="websiteOrSocial" type="text" placeholder="Website or @handle" maxLength="200" />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>Preferred date <b aria-hidden="true">*</b></span>
                    <input name="preferredDate" type="text" placeholder="A date, month, or flexible" maxLength="100" required />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>What do you serve or sell? <b aria-hidden="true">*</b></span>
                    <textarea name="offering" rows="3" maxLength="1200" required />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>Setup size and power needs <b aria-hidden="true">*</b></span>
                    <textarea name="setupNeeds" rows="3" placeholder="For example: 10×10 tent, 15-foot truck, or 110V power" maxLength="1200" required />
                  </label>
                  <label className="vendor-field vendor-field--wide">
                    <span>Anything else we should know?</span>
                    <textarea name="notes" rows="4" maxLength="2000" />
                  </label>
                </div>

                <button className="button button--coral vendor-submit" type="submit">
                  Email collaboration request
                </button>
                <p className="vendor-form-note">This opens your email app with your request filled in. Press send there.</p>
                {emailOpened ? (
                  <p className="vendor-form-note" role="status">
                    If nothing opened, email us at <a href="mailto:vibesupplypg@gmail.com">vibesupplypg@gmail.com</a>.
                  </p>
                ) : null}
              </form>
            </div>
          </section>

          <section className="collab-values" aria-label="What to expect">
            <article>
              <div className="collab-value__icon"><PinIcon /></div>
              <h2>Local first</h2>
              <p>We spotlight local talent and Punta Gorda businesses.</p>
            </article>
            <article>
              <div className="collab-value__icon"><HandshakeIcon /></div>
              <h2>Plan together</h2>
              <p>We&apos;ll work with you on logistics, timing, and setup details.</p>
            </article>
            <article>
              <div className="collab-value__icon"><HeartIcon /></div>
              <h2>Keep it welcoming</h2>
              <p>Great vibes, friendly faces, and a space everyone enjoys.</p>
            </article>
          </section>
        </section>
      </main>
      <Footer innerPage />
    </>
  )
}

function CoaPage({ product }) {
  return (
    <>
      <a className="skip-link" href="#coa-content">Skip to certificate</a>
      <main className="support-page" id="top">
        <Header innerPage />
        <section className="coa-page" id="coa-content" aria-labelledby="coa-title">
          <a href={`/hemp/${product.slug}`}>← {product.name} information</a>
          <p>Certificate of Analysis · {product.reportLabel}</p>
          <h1 id="coa-title">{product.fullName}</h1>
          <p>View the certificate below, or open the PDF directly.</p>
          <a className="button button--coral" href={product.pdf} target="_blank" rel="noreferrer">Open PDF ↗</a>
          <iframe
            className="coa-page__viewer"
            src={product.pdf}
            title={`${product.reportLabel} — ${product.fullName} Certificate of Analysis`}
          />
          <p>If the document doesn&apos;t display on your device, use the Open PDF link above.</p>
        </section>
      </main>
      <Footer innerPage />
    </>
  )
}

const LETTER_PARAGRAPHS = [
  'Washington changed the rules, so some products are coming off our shelves and off this website. The products did not change. The law did.',
  'Section 781 of Public Law 119-37 was signed on November 12, 2025, tucked into a government funding bill. Most of it took effect December 11, 2026. It rewrites what counts as hemp. Hemp is now capped at 0.3 percent total THC, counting THCA. Finished products are capped at 0.4 milligrams of total THC per container, not per serving. Cannabinoids made outside the plant, like delta-8, are out.',
  'Nobody voted on a hemp bill. There were no real hearings with the farmers who grew it, the veterans who use it, or the small shops like ours that sold it legal for years. It rode in on a funding bill.',
  'They did not think it through. 0.4 milligrams per container is so low it bans products that do not get anybody high, including full spectrum CBD. That is not a safety standard. That is a ban.',
  'These products helped people. Folks slept through the night. Folks got through a workday with bad backs and bad knees. Veterans and old folks reached for a gummy instead of a pill bottle. Farmers grew a legal crop. Small businesses paid rent, paid taxes, and employed people.',
  'We are following the law. The products that fall under the cap are off this site. We are not ashamed of them and we are not hiding. We are complying while we fight to fix it.',
  'Here is what Washington should do now. Repeal the cap and pass a real hemp bill, with hearings this time. Regulate it like adults. 21 and over. Testing. Honest labels. Child resistant packaging. Sensible limits set by people who understand the plant. Florida already does this with permits, age checks, testing, and labeling. Let the states run it, or set a federal standard that makes sense.',
  'I dug into how this got passed and who pushed it. The alcohol companies and the big marijuana companies spent millions lobbying for it. The hemp farmers and small shops did not stand a chance. I put it all on one page so you can read it yourself and decide.',
  'If you want these products back, tell your congressman the cap is wrong. Until then, ask us what is still legal. We will point you straight.',
]

function LetterContent() {
  return (
    <div className="letter-content">
      <p className="letter-eyebrow">A letter from Mr. Hillbilly · December 2026</p>
      <h2 className="letter-headline">Washington changed the rules.</h2>
      {LETTER_PARAGRAPHS.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
      <p className="letter-signature">
        Mr. Hillbilly<br />
        Vibe Supply Co., Punta Gorda, Florida
      </p>
      <a className="button button--coral" href="/congress/">
        Find your congressman <ArrowIcon />
      </a>
      <a className="button" href="/hemp-law/">
        Read how the hemp ban happened <ArrowIcon />
      </a>
    </div>
  )
}

function LetterSection() {
  return (
    <section className="letter-section" id="letter" aria-label="A letter from Mr. Hillbilly">
      <LetterContent />
    </section>
  )
}

function LetterPage() {
  return (
    <>
      <a className="skip-link" href="#letter-content">Skip to the letter</a>
      <main id="letter-content">
        <section className="letter-page" id="top">
          <Header innerPage />
          <LetterContent />
        </section>
      </main>
      <Footer innerPage />
    </>
  )
}

const CONSTITUENT_LETTER = `I am writing about Section 781 of Public Law 119-37, the hemp provision that took effect December 11, 2026. It caps finished hemp products at 0.4 milligrams of total THC per container. That is so low it bans products that do not get anybody high, including full spectrum CBD.

These products helped people in our state. Folks slept through the night. Folks got through a workday with bad backs and bad knees. Veterans and old folks reached for a gummy instead of a pill bottle. Farmers grew a legal crop and small businesses paid rent, paid taxes, and employed people.

This was tucked into a funding bill with no real hearings. Nobody sat down with the farmers, the veterans, or the small shops that sold these products legal for years.

Please repeal the cap and pass a real hemp bill, with hearings this time. Regulate it like adults: 21 and over, testing, honest labels, child resistant packaging, and sensible limits. Our state already regulates hemp. Let the states run it, or set a federal standard that makes sense.

Thank you for your time.`

function CongressMember({ member, role }) {
  return (
    <article className="congress-member">
      <h4>{member.name}</h4>
      <p className="congress-member__role">
        {role} · {member.party}
      </p>
      <p className="congress-member__links">
        <a href={`tel:+1${member.phone.replace(/[^0-9]/g, '')}`}>{member.phone}</a>
        <a href={member.website} target="_blank" rel="noreferrer">Website</a>
        <a href={member.contactForm} target="_blank" rel="noreferrer">Write to them</a>
      </p>
    </article>
  )
}

function CongressPage() {
  const [data, setData] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/congress-data.json')
      .then((response) => response.json())
      .then((json) => {
        if (!cancelled) setData(json)
      })
      .catch(() => {
        if (!cancelled) setData({ states: [] })
      })
    return () => {
      cancelled = true
    }
  }, [])

  const copyLetter = async () => {
    try {
      await window.navigator.clipboard.writeText(CONSTITUENT_LETTER)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <a className="skip-link" href="#congress-content">Skip to the directory</a>
      <main id="congress-content">
        <section className="congress-page" id="top">
          <Header innerPage />
          <div className="congress-intro">
            <div className="short-rule" />
            <h1>Find your congressman.</h1>
            <p>
              These are the states without legal recreational marijuana, where hemp products were the
              legal alternative and the new federal cap hits hardest. Find your state, find your
              district, and call or write. Congress publishes no direct email addresses, so writing
              means the contact form on each member&apos;s official site.
            </p>
            <p>
              Copy the letter below, open your congressman&apos;s contact form, paste it in, add your
              own information, and hit send.
            </p>
          </div>
          <section className="congress-letter" aria-labelledby="congress-letter-title">
            <h2 id="congress-letter-title">The letter to send</h2>
            {CONSTITUENT_LETTER.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <button className="button button--coral" type="button" onClick={copyLetter}>
              {copied ? 'Copied' : 'Copy the letter'}
            </button>
          </section>
          {!data && <p className="congress-loading">Loading the directory…</p>}
          {data && data.states.length > 0 && (
            <>
              <nav className="congress-states-nav" aria-label="States">
                {data.states.map((state) => (
                  <a key={state.stateCode} href={`#state-${state.stateCode}`}>{state.state}</a>
                ))}
              </nav>
              {data.states.map((state) => (
                <section
                  className="congress-state"
                  id={`state-${state.stateCode}`}
                  key={state.stateCode}
                  aria-labelledby={`state-${state.stateCode}-title`}
                >
                  <h2 id={`state-${state.stateCode}-title`}>
                    {state.state} <span>{state.medicalStatus}</span>
                  </h2>
                  <h3>U.S. Senators</h3>
                  <div className="congress-members">
                    {state.senators.map((member) => (
                      <CongressMember key={member.name} member={member} role="U.S. Senator" />
                    ))}
                  </div>
                  <h3>U.S. Representatives</h3>
                  <div className="congress-members">
                    {state.representatives.map((member) => (
                      <CongressMember
                        key={`${member.district}-${member.name}`}
                        member={member}
                        role={member.district === 0 ? 'At-large district' : `District ${member.district}`}
                      />
                    ))}
                    {(state.vacantDistricts ?? []).map((district) => (
                      <article className="congress-member" key={`vacant-${district}`}>
                        <h4>District {district}</h4>
                        <p className="congress-member__role">Seat currently vacant</p>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
              <p className="congress-note">
                Directory current as of December 12, 2026, for the 119th Congress. A new Congress
                takes office January 3, 2027, and this page will be updated then.
              </p>
            </>
          )}
          {data && data.states.length === 0 && (
            <p className="congress-loading">
              The directory could not load. You can find your representative at{' '}
              <a href="https://www.house.gov/representatives/find-your-representative" target="_blank" rel="noreferrer">
                house.gov
              </a>.
            </p>
          )}
        </section>
      </main>
      <Footer innerPage />
    </>
  )
}

function SupportPage() {
  return (
    <>
      <a className="skip-link" href="#support-content">Skip to support</a>
      <main id="support-content">
        <section className="support-page" id="top">
          <Header innerPage />
          <div className="support-page__grid">
            <div className="support-page__intro">
              <div className="short-rule" />
              <h1>We&apos;re here to help.</h1>
              <p>
                Questions about the store, hours, or a product? Reach out to the Vibe team.
              </p>
              <a className="button button--coral" href="mailto:vibesupplypg@gmail.com">Email support</a>
            </div>
            <section className="support-card" aria-labelledby="support-contact-title">
              <h2 id="support-contact-title">Vibe support</h2>
              <address>
                <a href="mailto:vibesupplypg@gmail.com">vibesupplypg@gmail.com</a>
                <a href="tel: +19412862750">(941) 286-2750</a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  5260 Duncan Rd, Unit 3<br />Punta Gorda, FL 33982
                </a>
                <Hours variant="support" />
              </address>
              <p>
                For faster help, include your name, question, and the product details you have.
                Please do not email identification documents or other sensitive information.
              </p>
            </section>
          </div>
          <section className="support-faq" aria-labelledby="support-faq-title">
            <h2 id="support-faq-title">Good to know.</h2>
            <div className="support-faq__items">
              <article>
                <h3>What are your hours?</h3>
                <p>Mon – Sat 12pm – 9pm, Sunday 12pm – 6pm.</p>
              </article>
              <article>
                <h3>Where are you?</h3>
                <p>5260 Duncan Rd, Unit 3, Punta Gorda, FL 33982.</p>
              </article>
              <article>
                <h3>Who can shop?</h3>
                <p>Vibe is for adults 21+ only. Please bring a valid ID.</p>
              </article>
            </div>
          </section>
        </section>
      </main>
      <Footer innerPage />
    </>
  )
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  // Hemp/COA pages exist only as QR landing spots. There is deliberately no
  // index of them, and nothing on the storefront links in: /hemp and unknown
  // slugs render the homepage, and only exact product slugs render a page.
  const hempProduct = findHempProduct('/hemp', currentPath)
  const coaProduct = findHempProduct('/coa', currentPath)
  const isHempDetailPage = Boolean(hempProduct)
  const isCoaPage = Boolean(coaProduct)
  const isSupportPage = currentPath === '/support'
  const isCollaboratePage = currentPath === '/collaborate'
  const isLetterPage = currentPath === '/letter'
  const isCongressPage = currentPath === '/congress'

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('reveal--visible')
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const pageTitle = isHempDetailPage
        ? `${hempProduct.fullName} Information & Lab Results | Vibe Smoke & Supply Co`
        : isCoaPage
      ? `${coaProduct.fullName} | ${coaProduct.reportLabel} | Vibe Smoke & Supply Co`
      : isCollaboratePage
      ? 'Food Truck & Pop-Up Collaborations | Vibe Smoke & Supply Co'
      : isSupportPage
        ? 'Support | Vibe Smoke & Supply Co'
      : isLetterPage
        ? 'A Letter from Mr. Hillbilly | Vibe Smoke & Supply Co'
      : isCongressPage
        ? 'Find Your Congressman | Vibe Smoke & Supply Co'
        : 'Vibe Smoke & Supply Co | Punta Gorda, FL'
    const pageDescription = isHempDetailPage
        ? `Read ${hempProduct.fullName} product information${hempProduct.label ? ', label warnings,' : ''} and the supplied laboratory report (${hempProduct.reportLabel}).`
        : isCoaPage
      ? `View the ${coaProduct.fullName} Certificate of Analysis (${coaProduct.reportLabel}) PDF from Vibe Smoke & Supply Co.`
      : isCollaboratePage
      ? 'Food trucks, makers, artists, and pop-up shops can request to collaborate at Vibe Smoke & Supply Co events in Punta Gorda, Florida.'
      : isSupportPage
        ? 'Contact Vibe Smoke & Supply Co support by email or phone, or visit us at 5260 Duncan Rd, Unit 3, Punta Gorda, FL 33982.'
      : isLetterPage
        ? 'A letter from Mr. Hillbilly on the federal hemp cap that took effect December 11, 2026, why products are coming off the shelves, and what Washington should do now.'
      : isCongressPage
        ? 'Find your U.S. Senators and Representative in the states without legal recreational marijuana, with phone numbers, websites, and contact forms, plus a ready-to-send letter on the federal hemp cap.'
        : 'Vibe Smoke & Supply Co is a veteran-owned smoke, vape, and supply shop at 5260 Duncan Rd, Unit 3, Punta Gorda, Florida. Now open seven days a week. Adults 21+ only.'
    const pageUrl = isHempDetailPage
      ? `https://www.vibesupplyco.org/hemp/${hempProduct.slug}`
      : isCoaPage
      ? `https://www.vibesupplyco.org/coa/${coaProduct.slug}`
      : isCollaboratePage
      ? 'https://www.vibesupplyco.org/collaborate'
      : isSupportPage
        ? 'https://www.vibesupplyco.org/support'
      : isLetterPage
        ? 'https://www.vibesupplyco.org/letter'
      : isCongressPage
        ? 'https://www.vibesupplyco.org/congress'
        : 'https://www.vibesupplyco.org/'

    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', pageUrl)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl)

    // Hemp and COA pages are QR landing spots: reachable, but kept out of search results.
    const isUnlisted = isHempDetailPage || isCoaPage
    let robotsMeta = document.querySelector('meta[name="robots"]')
    if (isUnlisted && !robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.setAttribute('name', 'robots')
      document.head.appendChild(robotsMeta)
    }
    robotsMeta?.setAttribute('content', isUnlisted ? 'noindex, nofollow' : 'index, follow')
  }, [isHempDetailPage, isCoaPage, isCollaboratePage, isSupportPage, isLetterPage, isCongressPage, hempProduct, coaProduct])

  if (isHempDetailPage) return (
    <>
      <a className="skip-link" href="#hemp-content">Skip to hemp information</a>
      <main className="support-page hemp-shell" id="top">
        <Header innerPage />
        <HempPages product={hempProduct} />
      </main>
      <Footer innerPage />
      <MobileNavigation innerPage />
    </>
  )
  if (isCoaPage) return <><CoaPage product={coaProduct} /><MobileNavigation innerPage /></>
  if (isCollaboratePage) return <><AgeGate /><DailyBanner /><CollaboratePage /><MobileNavigation innerPage /></>
  if (isSupportPage) return <><AgeGate /><DailyBanner /><SupportPage /><MobileNavigation innerPage /></>
  if (isLetterPage) return <><AgeGate /><DailyBanner /><LetterPage /><MobileNavigation innerPage /></>
  if (isCongressPage) return <><AgeGate /><DailyBanner /><CongressPage /><MobileNavigation innerPage /></>

  return (
    <>
      <AgeGate />
      <DailyBanner />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content">
        <DealBar /><StickyHeader /><RevampHero /><Reviews /><Catalog /><TrustStrip /><ShopUpdates /><Story /><ProductRail /><Tumblers /><CollaborationTeaser /><LetterSection /><Visit />
      </main>
      <Footer />
      <MobileNavigation /><MobileCallBar />
    </>
  )
}
