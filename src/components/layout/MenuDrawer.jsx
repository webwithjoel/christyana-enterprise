export default function MenuDrawer({ open, onClose }) {
  if (!open) return null
  const links = [
    ['Shop', '#shop'], ['Find My Pick', '#find-my-pick'], ["Can't Find Your Perfume?", '#source'],
    ['About', '#about'], ['Reviews', '#reviews'], ['Contact', '#contact'],
  ]
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button type="button" className="absolute inset-0 bg-charcoal/50" onClick={onClose} aria-label="Close menu" />
      <nav className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col bg-cream p-6 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-heading text-xl font-bold text-deep-purple">Menu</span>
          <button type="button" onClick={onClose} className="grid size-11 place-items-center" aria-label="Close menu">✕</button>
        </div>
        <div className="flex flex-col">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={onClose} className="border-b border-blush py-4 font-medium text-charcoal">{label}</a>
          ))}
          <a href="https://instagram.com/christyanah_enterprise" target="_blank" rel="noreferrer" className="py-4 font-medium text-royal-purple">Instagram</a>
        </div>
      </nav>
    </div>
  )
}
