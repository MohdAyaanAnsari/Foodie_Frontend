import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Menu, X, ShoppingCart } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleSidebar = () => setIsOpen(!isOpen)

  const navigate = useNavigate()

  const navLinks = [
    { to: "/public/About", label: "About" },
    { to: "/public/Menu", label: "Menu" },
    { to: "/public/BookATable", label: "Book a Table" },
    { to: "/public/Contact", label: "Contact" },
  ]

  // Helper function to handle Contact scroll vs normal navigation
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to === "/public/Contact") {
      e.preventDefault()
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      })
      setIsOpen(false)
    } else {
      setIsOpen(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-black text-white px-8 backdrop-blur-lg border-b border-white/10">
        <nav className="page-wrap flex items-center justify-between py-3 sm:py-4">
          <h2 className="m-0 text-base font-semibold tracking-tight">
            <Link to="/public" className="text-2xl font-bold px-2">Foodie</Link>
          </h2>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => handleLinkClick(e, link.to)}
                className="hover:text-white transition"
                activeProps={{ className: "text-white" }}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Cart"
            >
              <ShoppingCart size={24} />
            </button>
            <Link to="/auth/Register" className="px-4 py-2 bg-white text-black rounded font-medium hover:bg-gray-200 transition">
              Register
            </Link>
          </div>

          {/* Mobile Navigation Icons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Cart"
            >
              <ShoppingCart size={24} />
            </button>
            <button
              onClick={toggleSidebar}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop Overlay (Blurs content & closes sidebar on click) */}
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-md transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-64 bg-black border-l border-white/10 transform transition-transform duration-300 flex flex-col justify-between ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-8">
          <div className="flex justify-between items-center">
            <span className="text-white font-bold text-xl">Menu</span>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-gray-400 hover:text-white cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => handleLinkClick(e, link.to)}
                className="text-gray-400 text-lg hover:text-white transition"
                activeProps={{ className: "text-white font-medium" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-white/10">
          <Link
            to="/auth/Register"
            onClick={() => setIsOpen(false)}
            className="block text-center w-full py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition"
          >
            Register
          </Link>
        </div>
      </aside>
    </>
  )
}

hello world