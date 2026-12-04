import { useEffect, useState } from 'react'
import { formatNaira, lineTotal } from '../../utils/pricing'
import { useCart } from '../../context/useCart'

export default function ProductModal({ product, onClose }) {
  const { addLine } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [variant, setVariant] = useState(product?.variants?.[0]?.label || '')
  const [colour, setColour] = useState(product?.colours?.[0] || '')
  const [scent, setScent] = useState(product?.scents?.[0] || '')
  const [size, setSize] = useState(product?.sizes?.[0] || '')
  const [giftWrap, setGiftWrap] = useState(false)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!product) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const selections = {
    variant: variant || undefined,
    colour: colour || undefined,
    scent: scent || undefined,
    size: size || undefined,
    note: note || undefined,
    addOns: giftWrap ? [product.addOns?.[0]].filter(Boolean) : [],
  }
  const total = lineTotal({ product, quantity, selections })
  const modalImage = colour && product.colourImages?.[colour]
    ? product.colourImages[colour]
    : product.image

  const addToCart = () => {
    addLine({ product, quantity, selections })
    onClose()
  }

  const chips = (items, selected, setSelected) => (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const label = typeof item === 'string' ? item : item.label
        return (
          <button key={label} type="button" onClick={() => setSelected(label)}
            className={`min-h-11 rounded-full border-2 px-4 text-sm font-semibold ${selected === label ? 'border-royal-purple bg-royal-purple text-white' : 'border-blush bg-white text-charcoal'}`}>
            {label}
          </button>
        )
      })}
    </div>
  )

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <button type="button" className="absolute inset-0 bg-charcoal/60" onClick={onClose} aria-label="Close product modal" />
      <div className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-cream pb-24 shadow-2xl sm:max-w-lg sm:rounded-3xl">
        <div className="relative">
          <img src={modalImage} alt={product.title} className="aspect-[16/10] w-full object-cover sm:rounded-t-3xl" />
          <button type="button" onClick={onClose} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-cream text-charcoal shadow" aria-label="Close">✕</button>
        </div>
        <div className="p-5">
          <h2 id="product-modal-title" className="font-heading text-2xl font-bold text-deep-purple">{product.title}</h2>

          {product.variants && (
            <fieldset className="mt-5">
              <legend className="mb-1 text-sm font-bold text-charcoal">Choose option</legend>
              <p className="mb-3 text-xs text-brand-text/70">Select the available variant.</p>
              {chips(product.variants, variant, setVariant)}
            </fieldset>
          )}

          {product.colours && (
            <fieldset className="mt-5">
              <legend className="mb-1 text-sm font-bold text-charcoal">Colour</legend>
              <p className="mb-3 text-xs text-brand-text/70">Choose your preferred colour.</p>
              {chips(product.colours, colour, setColour)}
            </fieldset>
          )}

          {product.scents && (
            <fieldset className="mt-5">
              <legend className="mb-1 text-sm font-bold text-charcoal">Scent</legend>
              <p className="mb-3 text-xs text-brand-text/70">Choose a fragrance.</p>
              {chips(product.scents, scent, setScent)}
            </fieldset>
          )}

          {product.sizes && (
            <fieldset className="mt-5">
              <legend className="mb-1 text-sm font-bold text-charcoal">Size</legend>
              <p className="mb-3 text-xs text-brand-text/70">Choose from the available sizes.</p>
              {chips(product.sizes, size, setSize)}
            </fieldset>
          )}

          {product.addOns && (
            <label className="mt-5 flex min-h-11 items-center gap-3 text-sm font-semibold">
              <input type="checkbox" checked={giftWrap} onChange={(event) => setGiftWrap(event.target.checked)} className="size-5 accent-royal-purple" />
              Gift wrap — {formatNaira(product.addOns[0].price)}
            </label>
          )}

          {(product.noteLabel || product.id === 'perfume-oils') && (
            <label className="mt-5 block text-sm font-bold">
              {product.noteLabel || 'Preferred scent'}
              <textarea value={note} onChange={(event) => setNote(event.target.value)} rows="3" className="mt-2 w-full rounded-xl border border-blush bg-white p-3 font-normal" placeholder="Add a preference or special note" />
            </label>
          )}

          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm font-bold">Quantity</span>
            <div className="flex items-center overflow-hidden rounded-full border-2 border-blush">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid size-11 place-items-center" aria-label="Decrease quantity">−</button>
              <input type="number" min="1" value={quantity} onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))} className="w-12 border-0 bg-transparent text-center font-bold" aria-label="Quantity" />
              <button type="button" onClick={() => setQuantity((value) => value + 1)} className="grid size-11 place-items-center" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-10 flex min-h-20 items-center justify-between border-t border-blush bg-cream px-4 shadow-[0_-8px_24px_rgba(38,33,43,0.08)] sm:absolute sm:rounded-b-3xl">
          <div>
            <p className="text-xs text-brand-text/70">Estimated Total</p>
            <p className="font-heading text-xl font-bold text-deep-purple">{formatNaira(total)}</p>
          </div>
          <button type="button" onClick={addToCart} className="min-h-12 rounded-full bg-royal-purple px-5 text-sm font-bold text-white">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
