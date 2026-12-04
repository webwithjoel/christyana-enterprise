import { copy } from '../../data/copy'

export default function About() {
  return (
    <section id="about" className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <img src="/images/owner.jpg" alt="The Face Behind the Brand" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-royal-purple">Meet the brand</p>
          <h2 className="font-heading text-3xl font-bold text-deep-purple sm:text-4xl">The Face Behind the Brand</h2>
          <p className="mt-5 leading-8 text-brand-text">{copy.about}</p>
        </div>
      </div>
    </section>
  )
}
