import { formatNaira, cartSubtotal, deliveryFee, grandTotal } from '../../utils/pricing'

export default function CheckoutForm({ lines, delivery, setDelivery, name, setName, city, setCity, discreet, setDiscreet, notes, setNotes, onOrder }) {
  return (
    <div className="border-t border-blush pt-5">
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-charcoal">Delivery choice</legend>
        <div className="space-y-2">
          {[
            ['pickup', 'Pick up in Osogbo', '₦0'],
            ['within-osogbo', 'Delivery within Osogbo', formatNaira(deliveryFee('within-osogbo'))],
            ['other-states', 'Delivery to other states', 'Fee confirmed on WhatsApp'],
          ].map(([value, label, fee]) => (
            <label key={value} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border p-3 ${delivery === value ? 'border-royal-purple bg-blush/20' : 'border-blush bg-white'}`}>
              <input type="radio" name="delivery" value={value} checked={delivery === value} onChange={(event) => setDelivery(event.target.value)} className="size-5 accent-royal-purple" />
              <span className="flex-1 text-sm font-semibold">{label}</span>
              <span className="text-xs">{fee}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block text-sm font-bold">Customer name
        <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-blush bg-white px-3" autoComplete="name" />
      </label>
      <label className="mt-4 block text-sm font-bold">City / State
        <input value={city} onChange={(event) => setCity(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-blush bg-white px-3" autoComplete="address-level2" />
      </label>
      <label className="mt-4 block text-sm font-bold">Notes
        <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows="3" className="mt-2 w-full rounded-xl border border-blush bg-white p-3" />
      </label>
      <label className="mt-4 flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input type="checkbox" checked={discreet} onChange={(event) => setDiscreet(event.target.checked)} className="size-5 accent-royal-purple" />
        Pack it discreetly
      </label>

      <div className="mt-5 space-y-2 border-t border-blush pt-4 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><strong>{formatNaira(cartSubtotal(lines))}</strong></div>
        {delivery === 'other-states'
          ? <div className="flex justify-between"><span>Delivery</span><strong>Fee confirmed on WhatsApp</strong></div>
          : <div className="flex justify-between"><span>Delivery</span><strong>{formatNaira(deliveryFee(delivery))}</strong></div>}
        <div className="flex justify-between text-base"><span>Estimated total</span><strong className="text-deep-purple">{formatNaira(grandTotal(lines, delivery))}</strong></div>
      </div>
      <button type="button" onClick={onOrder} disabled={!lines.length} className="mt-5 min-h-12 w-full rounded-full bg-[#25D366] px-5 text-sm font-bold text-white disabled:opacity-50">Order on WhatsApp</button>
    </div>
  )
}
