import { useState } from 'react'
import MenuDrawer from './MenuDrawer'

export default function Header({ cartCount = 0, onCartOpen, onSearchOpen }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-blush/70 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex min-h-11 items-center gap-3" aria-label="Christyanah Enterprise home">
            <img src="/images/logo.png" alt="Christyanah Enterprise CE monogram" className="h-12 w-12 object-contain" />
            <span className="font-heading text-lg font-bold leading-tight text-deep-purple sm:text-xl">
              Christyanah<br />Enterprise
            </span>
          </a>
          <div className="flex items-center gap-1">
            <button type="button" onClick={onSearchOpen} className="grid size-11 place-items-center text-charcoal" aria-label="Search products">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            </button>
            <button type="button" onClick={onCartOpen} className="relative grid size-11 place-items-center text-charcoal" aria-label={`Cart with ${cartCount} items`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
              {cartCount > 0 && <span className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-charcoal">{cartCount}</span>}
            </button>
            <button type="button" onClick={() => setMenuOpen(true)} className="grid size-11 place-items-center text-charcoal" aria-label="Open menu">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
      </header>
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
