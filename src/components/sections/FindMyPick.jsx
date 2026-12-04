import { useState } from 'react'
import { readStorage, writeStorage } from '../../utils/storage'
import { openWhatsApp } from '../../utils/whatsapp'

export default function FindMyPick() {
  const [mode, setMode] = useState('me')
  const [thanks, setThanks] = useState(false)
  const [form, setForm] = useState(() => readStorage('christyanah-finder', { category: '', budget: '', mood: '', size: '', city: '', name: '', recipient: '', occasion: '', discreet: true }))
  const set = (field, value) => {
    const next = { ...form, [field]: value }
    setForm(next)
    writeStorage('christyanah-finder', next)
  }

  const submit = (event) => {
    event.preventDefault()
    const needsPerfume = ['Perfume', 'Body spray or roll-on'].includes(form.category)
    const needsClothing = ['Lingerie and underwear', 'Nightwear', 'Thrift wear'].includes(form.category)
    const lines = [
      'Hello Christyanah Enterprise, help me find the right pick:',
      `Mode: ${mode === 'me' ? 'For me' : 'A gift for someone'}`,
      `Looking for: ${form.category || 'Not sure yet'}`,
      `Budget: ${form.budget || 'Not specified'}`,
      needsPerfume ? `Scent mood: ${form.mood || 'Not specified'}` : '',
      needsClothing ? `Size: ${form.size || 'Not specified'}` : '',
      `City / State: ${form.city || 'Not specified'}`,
      `Name: ${form.name || 'Not specified'}`,
      mode === 'gift' ? `Who is it for: ${form.recipient || 'Not specified'}` : '',
      mode === 'gift' ? `Occasion: ${form.occasion || 'Not specified'}` : '',
      mode === 'gift' ? `Pack it discreetly: ${form.discreet ? 'Yes' : 'No'}` : '',
    ].filter(Boolean)
    setThanks(true)
    window.setTimeout(() => openWhatsApp(lines.join('\n')), 400)
  }

  const perfume = ['Perfume', 'Body spray or roll-on'].includes(form.category)
  const clothing = ['Lingerie and underwear', 'Nightwear', 'Thrift wear'].includes(form.category)
  const fieldClass = 'mt-2 min-h-11 w-full rounded-xl border border-blush bg-white px-3'

  return (
    <section id="find-my-pick" className="bg-blush/20 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold text-deep-purple sm:text-4xl">Not Sure What to Pick?</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7">Tell us a little and we'll recommend something for you or for someone special.</p>
        {thanks && <div className="mt-5 rounded-2xl border border-gold bg-cream p-4 text-center text-sm font-semibold text-deep-purple" role="status">Thank you! Your recommendation request is ready on WhatsApp.</div>}
        <div className="mt-6 grid grid-cols-2 rounded-full border-2 border-royal-purple bg-white p-1">
          <button type="button" onClick={() => setMode('me')} className={`min-h-11 rounded-full text-sm font-bold ${mode === 'me' ? 'bg-royal-purple text-white' : 'text-deep-purple'}`}>For me</button>
          <button type="button" onClick={() => setMode('gift')} className={`min-h-11 rounded-full text-sm font-bold ${mode === 'gift' ? 'bg-royal-purple text-white' : 'text-deep-purple'}`}>A gift for someone</button>
        </div>
        <form onSubmit={submit} className="mt-6 rounded-3xl border border-blush bg-cream p-5 shadow-sm sm:p-7">
          <label className="block text-sm font-bold">What are you looking for?
            <select value={form.category} onChange={(event) => set('category', event.target.value)} className={fieldClass} required>
              <option value="">Choose an option</option>
              {['Perfume', 'Body spray or roll-on', 'Lingerie and underwear', 'Nightwear', 'Thrift wear', 'Not sure yet'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="mt-4 block text-sm font-bold">Budget
            <select value={form.budget} onChange={(event) => set('budget', event.target.value)} className={fieldClass}>
              {['Under ₦5,000', '₦5,000 to ₦10,000', '₦10,000 to ₦20,000', 'Above ₦20,000'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          {perfume && <label className="mt-4 block text-sm font-bold">Scent mood
            <select value={form.mood} onChange={(event) => set('mood', event.target.value)} className={fieldClass}>
              {['Fresh', 'Sweet and vanilla', 'Woody', 'Floral', 'Surprise me'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>}
          {clothing && <label className="mt-4 block text-sm font-bold">Size
            <select value={form.size} onChange={(event) => set('size', event.target.value)} className={fieldClass}>
              {['S', 'M', 'L', 'XL', 'XXL'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>}
          {mode === 'gift' && (
            <>
              <label className="mt-4 block text-sm font-bold">Who is it for?
                <select value={form.recipient} onChange={(event) => set('recipient', event.target.value)} className={fieldClass}>
                  {['Wife or girlfriend', 'Husband or boyfriend', 'Mum', 'Friend', 'Colleague', 'Other'].map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="mt-4 block text-sm font-bold">Occasion
                <select value={form.occasion} onChange={(event) => set('occasion', event.target.value)} className={fieldClass}>
                  {['Birthday', 'Anniversary', 'Christmas', 'Valentine', 'Thank you', 'Just because'].map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="mt-4 flex min-h-11 items-center gap-3 text-sm font-semibold">
                <input type="checkbox" checked={form.discreet} onChange={(event) => set('discreet', event.target.checked)} className="size-5 accent-royal-purple" />
                Pack it discreetly
              </label>
            </>
          )}
          <label className="mt-4 block text-sm font-bold">City or state
            <input value={form.city} onChange={(event) => set('city', event.target.value)} className={fieldClass} />
          </label>
          <label className="mt-4 block text-sm font-bold">Your name
            <input value={form.name} onChange={(event) => set('name', event.target.value)} className={fieldClass} />
          </label>
          <button type="submit" className="mt-6 min-h-12 w-full rounded-full bg-royal-purple px-6 text-sm font-bold text-white">Find My Pick</button>
        </form>
      </div>
    </section>
  )
}
