import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Menu, X, ShoppingCart, UserCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { type Variants } from 'framer-motion'
import useAuth from "../hooks/useAuth";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const { user, isAuthenticated, loading } = useAuth();

  const navigate = useNavigate();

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

  // Mobile Menu Stagger Variants
  const sidebarVariants: Variants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.07,
        delayChildren: 0.1
      }
    }
  }

  const menuItemVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  }

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-black text-white px-8 backdrop-blur-lg border-b border-white/10"
      >
        <nav className="page-wrap flex items-center justify-between py-3 sm:py-4">
          <motion.h2
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="m-0 text-base font-semibold tracking-tight cursor-pointer"
            onClick={() => navigate({ to: '/' })}
          >
            <img src="/foodie.png" alt="" width={80} />
          </motion.h2>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            {navLinks.map((link) => (
              <motion.div key={link.to} whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link
                  to={link.to}
                  onClick={(e) => handleLinkClick(e, link.to)}
                  className="hover:text-white transition"
                  activeProps={{ className: "text-white" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Cart"
            >
              <ShoppingCart size={24} />
            </motion.button>

            {!loading && (
              isAuthenticated ? (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => navigate({ to: "/public/profile" })}
                  className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
                  aria-label="Profile"
                >
                  <UserCircle size={26} />
                </motion.button>
              ) : (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/auth/Register"
                    className="px-4 py-2 bg-white text-black rounded font-medium hover:bg-gray-200 transition"
                  >
                    Register
                  </Link>
                </motion.div>
              )
            )}


          </div>

          {/* Mobile Navigation Icons */}
          <div className="flex items-center gap-2 md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Cart"
            >
              <ShoppingCart size={24} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleSidebar}
              className="cursor-pointer p-1 hover:bg-white/10 rounded-md transition"
              aria-label="Toggle Menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer & Overlay handled via AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar Drawer */}
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 z-50 h-full w-64 bg-black border-l border-white/10 flex flex-col justify-between"
            >
              <div className="flex flex-col p-6 gap-8">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-xl">Menu</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-white cursor-pointer"
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <motion.div key={link.to} variants={menuItemVariants}>
                      <Link
                        to={link.to}
                        onClick={(e) => handleLinkClick(e, link.to)}
                        className="text-gray-400 text-lg hover:text-white transition block"
                        activeProps={{ className: "text-white font-medium" }}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>



              {!loading && (
                isAuthenticated ? (
                  <motion.div variants={menuItemVariants} className="p-6 border-t border-white/10">
                    <Link
                      to="/public/profile"
                      onClick={() => setIsOpen(false)}
                      className="flex justify-center gap-2 text-center w-full py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition"
                    >
                      <UserCircle size={26} /> Account
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div variants={menuItemVariants} className="p-6 border-t border-white/10">
                    <Link
                      to="/auth/Register"
                      onClick={() => setIsOpen(false)}
                      className="block text-center w-full py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition"
                    >
                      Register
                    </Link>
                  </motion.div>
                )
              )}

            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}