import { categories } from '../../data/categories'

export default function CategoryCards({ onSelect }) {
  return (
    <section id="shop" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-deep-purple sm:text-4xl">Shop by Category</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <button key={category.id} type="button" onClick={() => onSelect(category)} className="group relative min-h-52 overflow-hidden rounded-2xl text-left shadow-md" aria-label={`View ${category.title}`}>
              <img src={category.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                <span><span className="block font-heading text-xl font-bold">{category.title}</span><span className="mt-1 block text-xs text-white/85">{category.caption}</span></span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/60 text-xl">→</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
