import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import StatStrip from './components/sections/StatStrip'
import CategoryCards from './components/sections/CategoryCards'
import CategoryPanel from './components/sections/CategoryPanel'
import Featured from './components/sections/Featured'
import About from './components/sections/About'
import Reviews from './components/sections/Reviews'
import FinalCta from './components/sections/FinalCta'
import { useState } from 'react'
import ProductModal from './components/product/ProductModal'
import { useCart } from './context/useCart'
import CartDrawer from './components/cart/CartDrawer'
import FindMyPick from './components/sections/FindMyPick'
import SourceIt from './components/sections/SourceIt'
import SearchOverlay from './components/layout/SearchOverlay'

function App() {
  const [category, setCategory] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { cartCount } = useCart()
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <AnnouncementBar />
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} onSearchOpen={() => setSearchOpen(true)} />
      <main>
        <Hero />
        <StatStrip />
        <CategoryCards onSelect={setCategory} />
        <Featured onCustomize={setSelectedProduct} />
        <FindMyPick />
        <SourceIt />
        <About />
        <Reviews />
        <FinalCta />
      </main>
      <CategoryPanel category={category} onClose={() => setCategory(null)} onCustomize={setSelectedProduct} />
      {selectedProduct && (
        <ProductModal key={selectedProduct.id} product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      {searchOpen && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onProduct={setSelectedProduct} />}
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
