import { useState } from 'react'
import { readStorage, writeStorage } from '../../utils/storage'
import { openWhatsApp } from '../../utils/whatsapp'

export default function SourceIt() {
  const [form, setForm] = useState(() => readStorage('christyanah-source', { perfume: '', brand: '', size: '', budget: '', name: '', city: '' }))
  const set = (field, value) => {
    const next = { ...form, [field]: value }
    setForm(next)
    writeStorage('christyanah-source', next)
  }
  const submit = (event) => {
    event.preventDefault()
    const message = [
      'Please help me source this perfume',
      `Perfume name: ${form.perfume}`,
      `Brand: ${form.brand}`,
      `Size: ${form.size || 'Not specified'}`,
      `Budget: ${form.budget || 'Not specified'}`,
      `Your name: ${form.name || 'Not specified'}`,
      `City / State: ${form.city || 'Not specified'}`,
    ].join('\n')
    openWhatsApp(message)
  }
  const fieldClass = 'mt-2 min-h-11 w-full rounded-xl border border-blush bg-white px-3'

  return (
    <section id="source" className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold text-deep-purple sm:text-4xl">Can't Find Your Perfume?</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7">We are not limited to the perfumes we post. Tell us the name and brand of the one you're looking for and we'll source it for you.</p>
        <form onSubmit={submit} className="mt-7 rounded-3xl border border-blush bg-cream p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['perfume', 'Perfume name', true],
              ['brand', 'Brand', true],
              ['size', 'Size (optional)', false],
              ['budget', 'Budget (optional)', false],
              ['name', 'Your name', true],
              ['city', 'City or state', true],
            ].map(([field, label, required]) => (
              <label key={field} className="text-sm font-bold">{label}
                <input value={form[field]} onChange={(event) => set(field, event.target.value)} required={required} className={fieldClass} />
              </label>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-brand-text/70">Have a picture? Send it on WhatsApp after the message opens.</p>
          <button type="submit" className="mt-5 min-h-12 w-full rounded-full bg-royal-purple px-6 text-sm font-bold text-white">Source My Perfume</button>
        </form>
      </div>
    </section>
  )
}
