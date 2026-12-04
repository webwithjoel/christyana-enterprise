import { products } from '../../data/products'
import ProductCard from '../product/ProductCard'

export default function Featured({ onCustomize }) {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-deep-purple sm:text-4xl">Customer Favourites</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((product) => product.featured).map((product) => (
            <ProductCard key={product.id} product={product} onCustomize={onCustomize} />
          ))}
        </div>
      </div>
    </section>
  )
}
