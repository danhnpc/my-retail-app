"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { ShoppingCart, Search, Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-secondary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg"></div>
            <span className="text-xl font-bold text-primary hidden sm:inline">RetailHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition">
              Shop
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition">
              About
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent transition">
              Contact
            </a>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-lg transition">
              <Search size={20} className="text-foreground" />
            </button>
            <button className="p-2 hover:bg-secondary rounded-lg transition relative">
              <ShoppingCart size={20} className="text-foreground" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-secondary flex flex-col gap-3">
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent">
              Shop
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent">
              About
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-accent">
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
