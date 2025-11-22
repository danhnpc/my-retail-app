import { ShoppingCart, Heart } from "lucide-react"
import type { Product } from "../types/Product"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative bg-secondary aspect-square overflow-hidden">
        <img
          src={product.image || "/placeholder.svg?height=300&width=300&query=product"}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full hover:bg-secondary transition">
          <Heart size={18} className="text-primary" />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs font-semibold text-accent uppercase mb-2">{product.category}</p>
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted mb-4 line-clamp-2">{product.description}</p>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
          <button className="p-2 bg-accent text-white rounded-lg hover:bg-opacity-90 transition">
            <ShoppingCart size={18} />
          </button>
        </div>

        {/* Stock Status */}
        <div className="mt-3 text-xs text-muted">
          {product.stock > 0 ? (
            <span className="text-green-600 font-semibold">In Stock</span>
          ) : (
            <span className="text-red-600 font-semibold">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  )
}
