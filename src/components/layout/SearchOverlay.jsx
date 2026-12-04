import { useMemo, useState } from 'react'
import { products } from '../../data/products'

export default function SearchOverlay({ open, onClose, onProduct }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products
    return products.filter((product) =>
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term),
    )
  }, [query])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] bg-cream/98 p-4" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <label className="flex-1">
            <span className="sr-only">Search products</span>
            <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="min-h-12 w-full rounded-full border-2 border-blush bg-white px-5" />
          </label>
          <button type="button" onClick={onClose} className="grid size-12 shrink-0 place-items-center rounded-full border border-blush" aria-label="Close search">✕</button>
        </div>
        <p className="mt-5 text-sm font-semibold text-brand-text/70">{results.length} result{results.length === 1 ? '' : 's'}</p>
        <div className="mt-3 grid max-h-[calc(100vh-150px)] gap-3 overflow-y-auto sm:grid-cols-2">
          {results.map((product) => (
            <button key={product.id} type="button" onClick={() => { onProduct(product); onClose() }} className="flex min-h-24 items-center gap-3 rounded-2xl border border-blush bg-white p-3 text-left">
              <img src={product.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
              <span>
                <span className="block font-heading font-bold text-deep-purple">{product.title}</span>
                <span className="mt-1 block text-sm font-bold">From ₦{product.price.toLocaleString('en-NG')}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
