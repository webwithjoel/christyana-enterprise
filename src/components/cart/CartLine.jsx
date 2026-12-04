import { formatNaira, lineTotal } from '../../utils/pricing'

export default function CartLine({ line, onUpdate, onRemove }) {
  const selections = line.selections || {}
  const options = [selections.variant, selections.colour, selections.scent, selections.size, selections.note]
    .filter(Boolean).join(', ')

  return (
    <article className="flex gap-3 rounded-2xl border border-blush bg-white p-3">
      <img src={line.product.image} alt={line.product.title} loading="lazy" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-bold leading-5 text-deep-purple">{line.product.title}</h3>
        {options && <p className="mt-1 text-xs text-brand-text/70">{options}</p>}
        <p className="mt-2 font-bold text-charcoal">{formatNaira(lineTotal(line))}</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-blush">
            <button type="button" onClick={() => onUpdate(line.id, { quantity: Math.max(1, line.quantity - 1) })} className="grid size-11 place-items-center" aria-label="Decrease quantity">−</button>
            <input type="number" min="1" value={line.quantity} onChange={(event) => onUpdate(line.id, { quantity: Math.max(1, Number(event.target.value) || 1) })} className="w-10 border-0 text-center" aria-label={`Quantity for ${line.product.title}`} />
            <button type="button" onClick={() => onUpdate(line.id, { quantity: line.quantity + 1 })} className="grid size-11 place-items-center" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" onClick={() => onRemove(line.id)} className="min-h-11 px-2 text-xs font-semibold text-red-700">Remove</button>
        </div>
      </div>
    </article>
  )
}
