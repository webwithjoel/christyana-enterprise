import { useEffect, useState } from 'react'
import { useCart } from '../../context/useCart'
import CartLine from './CartLine'
import CheckoutForm from './CheckoutForm'
import { buildCartMessage, openWhatsApp } from '../../utils/whatsapp'

export default function CartDrawer({ open, onClose }) {
  const { lines, removeLine, updateLine } = useCart()
  const [delivery, setDelivery] = useState('pickup')
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [notes, setNotes] = useState('')
  const [discreet, setDiscreet] = useState(true)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])

  if (!open) return null

  const order = () => {
    openWhatsApp(buildCartMessage({ lines, delivery, name, city, notes, discreet }))
  }

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button type="button" className="absolute inset-0 bg-charcoal/55" onClick={onClose} aria-label="Close cart" />
      <aside className="relative h-full w-full overflow-y-auto bg-cream p-4 shadow-2xl sm:max-w-lg sm:p-6">
        <div className="mb-5 flex min-h-12 items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-deep-purple">Your Cart</h2>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center" aria-label="Close cart">✕</button>
        </div>
        {!lines.length ? (
          <div className="grid min-h-52 place-items-center rounded-2xl border border-blush bg-white p-6 text-center text-brand-text/70">Your cart is empty.</div>
        ) : (
          <div className="space-y-3">
            {lines.map((line) => <CartLine key={line.id} line={line} onUpdate={updateLine} onRemove={removeLine} />)}
          </div>
        )}
        <CheckoutForm lines={lines} delivery={delivery} setDelivery={setDelivery} name={name} setName={setName} city={city} setCity={setCity} discreet={discreet} setDiscreet={setDiscreet} notes={notes} setNotes={setNotes} onOrder={order} />
      </aside>
    </div>
  )
}
