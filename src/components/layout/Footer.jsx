import { business } from '../../data/business'

export default function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src="/images/logo.png" alt="Christyanah Enterprise CE monogram" className="mb-4 h-16 w-16 object-contain" loading="lazy" />
          <p className="font-heading text-xl">Christyanah Enterprise</p>
          <p className="mt-2 italic text-blush">{business.tagline}</p>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-lg text-gold">Visit & Contact</h2>
          <p className="text-sm leading-7">{business.address}<br />{business.location}<br />{business.hours}</p>
          <a className="mt-3 inline-block min-h-11 text-sm text-gold" href={`https://wa.me/${business.whatsappNumber}`}>{business.phoneDisplay}</a>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-lg text-gold">Follow</h2>
          <a className="inline-flex min-h-11 items-center text-sm text-white" href={business.instagramUrl} target="_blank" rel="noreferrer">{business.instagramHandle}</a>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-lg text-gold">Our Promise</h2>
          <ul className="space-y-2 text-sm">
            {business.promises.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
        Prices, reviews and some wording are samples for this preview.
      </div>
    </footer>
  )
}
