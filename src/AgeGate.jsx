import { useEffect, useState } from 'react'

const STORAGE_KEY = 'vibe-age-verified'

// Age gate + December specials popup. Shows as soon as the site opens.
// Step 1 asks 21+. Step 2 shows the December specials with photos.
// Remembered for the browser session so it shows once per visit.
export default function AgeGate() {
  const [step, setStep] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY)
      if (saved === 'yes') return null
      if (saved === 'no') return 'denied'
    } catch {
      // Private browsing can block storage; fall through to the age check.
    }
    return 'age'
  })

  useEffect(() => {
    if (step === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [step])

  if (step === null) return null

  const remember = (value) => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Storage unavailable; the gate simply shows again next visit.
    }
  }

  const confirmAge = () => {
    remember('yes')
    setStep('specials')
  }

  const denyAge = () => {
    remember('no')
    setStep('denied')
  }

  const enterShop = () => setStep(null)

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="age-gate__card">
        {step === 'age' && (
          <>
            <img className="age-gate__logo" src="/assets/vibe-logo.png" alt="Vibe Smoke and Supply Co" />
            <h2 id="age-gate-title" className="age-gate__title">Are you 21 or older?</h2>
            <p className="age-gate__text">You must be 21 or older to enter Vibe Smoke &amp; Supply Co.</p>
            <div className="age-gate__buttons">
              <button type="button" className="button button--coral age-gate__button" onClick={confirmAge} autoFocus>
                Yes, I&apos;m 21+
              </button>
              <button type="button" className="button age-gate__button age-gate__button--plain" onClick={denyAge}>
                No, I&apos;m under 21
              </button>
            </div>
          </>
        )}

        {step === 'specials' && (
          <>
            <h2 id="age-gate-title" className="age-gate__title">{SPECIALS_NAME}</h2>
            <p className="age-gate__text">In store now at Vibe Supply, Punta Gorda.&#32;{SPECIALS_SUB}</p>
            <div className="age-gate__deals">
              <article className="age-gate__deal age-gate__deal--poster">
                <img src="/assets/beri-cliq-alaskan-mint.jpg" alt="Beri Cliq Alaskan Mint refillable pod" loading="lazy" />
                <h3>Beri Cliq</h3>
                <p>Mix and match any 5 for $55. A battery counts as one of the 5.</p>
              </article>
              <article className="age-gate__deal">
                <img src="/assets/shop-interior.jpg" alt="Inside Vibe Supply" loading="lazy" />
                <h3>Buy 2, get 1 half off</h3>
                <p>All vapes except $5 vapes.</p>
                <p className="age-gate__fineprint">$5 vapes are Dominion and VNM.</p>
              </article>
            </div>
            <div className="age-gate__buttons">
              <button type="button" className="button button--coral age-gate__button" onClick={enterShop} autoFocus>
                Enter the shop
              </button>
            </div>
          </>
        )}

        {step === 'denied' && (
          <>
            <img className="age-gate__logo" src="/assets/vibe-logo.png" alt="Vibe Smoke and Supply Co" />
            <h2 id="age-gate-title" className="age-gate__title">Sorry, 21+ only</h2>
            <p className="age-gate__text">You must be 21 or older to visit Vibe Smoke &amp; Supply Co.</p>
            <div className="age-gate__buttons">
              <a className="button button--coral age-gate__button" href="https://www.google.com">
                Leave the site
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
const SPECIALS_NAME = 'Peanut Approved, Bishop Blamed'
const SPECIALS_SUB = "Prices as marked in store. Be sure to ask for Hillbilly — he's got the old fashion deals. Let's find that discount or even a barter."
