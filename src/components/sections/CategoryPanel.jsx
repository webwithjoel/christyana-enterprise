import { products } from '../../data/products'
import ProductCard from '../product/ProductCard'

export default function CategoryPanel({ category, onClose, onCustomize }) {
  if (!category) return null
  const items = products.filter((product) => product.category === category.id)
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`${category.title} products`}>
      <button type="button" className="absolute inset-0 bg-charcoal/55" onClick={onClose} aria-label="Close category panel" />
      <aside className="relative h-full w-full overflow-y-auto bg-cream p-4 shadow-2xl sm:max-w-2xl sm:p-6">
        <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-5 flex min-h-20 items-center justify-between border-b border-blush bg-cream px-4 sm:-mx-6 sm:-mt-6 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-deep-purple">{category.title}</h2>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center" aria-label="Close category panel">✕</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </aside>
    </div>
  )
}
