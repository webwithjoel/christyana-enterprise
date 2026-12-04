import { useState } from 'react'
import { reviews } from '../../data/reviews'

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const review = reviews[index]
  const onTouchEnd = (event) => {
    if (touchStart === null) return
    const distance = event.changedTouches[0].clientX - touchStart
    if (Math.abs(distance) > 40) setIndex((current) => distance < 0
      ? (current + 1) % reviews.length
      : (current - 1 + reviews.length) % reviews.length)
  }

  return (
    <section id="reviews" className="overflow-hidden bg-blush/25 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-bold text-deep-purple sm:text-4xl">What Our Customers Say</h2>
        <div className="mx-auto mt-8 max-w-xl">
          <div onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={onTouchEnd} className="grid min-h-80 touch-pan-y place-items-center rounded-3xl border border-blush bg-cream p-5 shadow-sm">
            {review.type === 'image' ? (
              <img src={review.image} alt={review.alt} loading="lazy" className="max-h-[420px] w-full rounded-2xl object-contain" />
            ) : (
              <blockquote className="max-w-sm text-center font-heading text-2xl font-bold italic text-deep-purple">“{review.quote}”</blockquote>
            )}
          </div>
          <div className="mt-5 flex justify-center gap-2">
            {reviews.map((item, itemIndex) => (
              <button key={itemIndex} type="button" onClick={() => setIndex(itemIndex)} className={`h-11 rounded-full transition-all ${itemIndex === index ? 'w-11 bg-royal-purple' : 'w-11 border-2 border-royal-purple'}`} aria-label={`Show review ${itemIndex + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
