import { useState } from 'react'
import './reviews.css'

const reviews = [
  { name: 'Sharla R.', text: 'Such a fun welcome just walking in. Great service. Beautiful shop. My new favorite go to.', feature: true },
  { name: 'ACE of Spades', text: 'When I say above and beyond, that is an understatement. Hillbilly is the type of shop owner that makes you feel more than welcomed. His "VIBE" is literally warm and inviting. Come shop ladies and gentlemen, you won\'t be disappointed in the service you\'re experiencing 🙂.' },
  { name: 'Albert M.', text: 'The owner is just fantastic! The vibe is super!! Highly recommended!' },
  { name: 'Abbigail M.', text: 'Great place and amazing owner!! $5 vapes are unbeatable and great pre rolls!!! Amazing atmosphere and Peanut is the greatest salesperson!!' },
  { name: 'Lawrence L.', text: 'Downy too earth and loving vibes.' },
  { name: 'A neighbor', text: 'Owner was very cool laid back and they had alot but if they didnt have something i wanted i tell them what it is and they would have it for me within 2 days and keep stocked. Highly recommend' },
  { name: 'Travis R.', text: 'Shop is amazing well stocked and the staff is good time shopping experience. Highly recommend using him for all smoking and vape products.' },
  { name: 'K M', text: 'Billy is a class act!! Great shop with great products! I bought a charger and some other things, Billy is the man!!!' },
  { name: 'Gee W.', text: 'Great customer service! Please stop by and check them out, great people!' },
  { name: 'Daniel O.', text: 'Best shop in PG veterans owned this is where ill be going nice pieces friendly staff with a great selection !!! Super nice store awesome prices' },
  { name: 'Mike G.', text: 'Had a amazing experience visiting the vibes vape shop the owner and his wife were great and had nothing but positive vibes will be my go to vape store in punta Gorda digital design grinder was my purchase and loved how we flipped a coin to make the price just right ✌️' },
  { name: 'Matlock', text: 'what to say this place answered my questions with honesty and hard facts great products and cool merchandise .. I liked it ...but that’s just coming from a normal guy ..' },
  
  { name: 'Madison', text: 'amazing people, always welcoming! great prices as well.. definitely recommend!! go support them' },
  { name: 'Shayla B.', text: 'This is a very amazing place, very nice people, calm environment, workers are very nice and funny.i love how welcoming this place is overall great.' },
]

export default function Reviews() {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? reviews : reviews.slice(0, 1)
  return (
    <section className="wat" id="reviews" aria-labelledby="wat-heading">
      <div className="wat-wrap">
        <div className="wat-kicker">Vibe Smoke & Supply Co. · Punta Gorda</div>
        <h2 className="wat-heading" id="wat-heading">Word Around Town</h2>
        <p className="wat-sub">Classy shop. Hillbilly welcome. Neighbors said it best.</p>
        <div className="wat-badge" aria-label="Rated 5.0 out of 5 stars">★★★★★ 5.0</div>
        <div className="wat-grid">
          {shown.map((review) => (
            <article className={review.feature ? 'wat-card wat-feature' : 'wat-card'} key={review.name}>
              <div className="wat-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>“{review.text}”</p>
              <div className="wat-name">— {review.name}</div>
            </article>
          ))}
        </div>
        <button type="button" className="wat-expand" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer reviews' : 'See all 14 reviews'}</button>
        <div className="wat-foot">
          5260 Duncan Rd, Punta Gorda, FL · 941-286-2750
          <br /> Mon–Sat 12–9pm · Sun 12–6pm · 21+ with valid ID
        </div>
      </div>
    </section>
  )
}
