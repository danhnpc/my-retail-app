import Hero from "../components/Hero"
import ProductGrid from "../components/ProductGrid"

export default function HomePage() {
  return (
    <div className="space-y-16 py-16">
      <Hero />
      <section className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Featured Products</h2>
          <p className="text-muted text-lg">Explore our latest collection of premium items</p>
        </div>
        <ProductGrid />
      </section>
    </div>
  )
}
