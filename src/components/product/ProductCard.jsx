export default function ProductCard({ product, onCustomize }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-blush bg-white shadow-sm">
      <div className="aspect-[4/3] overflow-hidden bg-blush/20">
        <img src={product.image} alt={product.title} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="min-h-12 font-heading text-lg font-bold leading-6 text-deep-purple">{product.title}</h3>
        <p className="mt-2 text-base font-bold text-charcoal">From ₦{product.price.toLocaleString('en-NG')}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onCustomize?.(product)} className="min-h-11 rounded-full border-2 border-gold px-3 text-xs font-semibold text-deep-purple">Customize</button>
          <button type="button" onClick={() => onCustomize?.(product)} className="min-h-11 rounded-full bg-royal-purple px-3 text-xs font-semibold text-white">Add to Cart</button>
        </div>
      </div>
    </article>
  )
}
