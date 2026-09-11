import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'

export const Route = createFileRoute('/public/About')({
  component: About,
})

// Reusable TypeScript-safe variants
const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1], // Smooth cubic-bezier
    },
  },
}

const imageScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
}

function About() {
  useEffect(() => {
    document.title = "About | Foodie | Taste the Tradition"
  }, [])

  return (
    <main className="w-full bg-black text-white selection:bg-white selection:text-black">
      {/* Hero Section with Big Logo */}
      <section className="relative flex flex-col items-center justify-center min-h-[50vh] px-6 py-20 text-center border-b border-neutral-800/80 bg-neutral-950">
        <motion.div
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center max-w-4xl mx-auto space-y-6"
        >
          {/* Big Brand Logo */}
          <div className="relative group">
            <img
              src="/about.png" // Update this with your actual logo file path
              alt="Foodie Logo"
              className="relative w-150 h-40 object-contain filter drop-shadow-2xl"
            />
          </div>

          <h1 className="text-2xl md:text-4xl font-serif tracking-tight text-neutral-100">
            Crafted with Passion, Served with Pride.
          </h1>
        </motion.div>
      </section>

      {/* Story Section */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="px-6 py-20 md:py-28 text-center flex flex-col items-center max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-serif mb-6 tracking-wide">
          Our Story
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-neutral-300 font-light max-w-2xl">
          Our journey began in a humble kitchen driven by a relentless vision. We strive to bring 
          authentic, farm-to-table flavors directly to your neighborhood—preserving centuries of tradition 
          while embracing modern culinary craft.
        </p>
      </motion.section>

      {/* Full-width Image Band 1 */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="w-full h-[45vh] md:h-[60vh] overflow-hidden relative group"
      >
        <img
          src="/about1.jpg"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
          alt="Delicious food display"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
      </motion.div>

      {/* Kitchen Section */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="px-6 py-20 md:py-28 text-center flex flex-col items-center max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-serif mb-6 tracking-wide">
          In the Kitchen
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-neutral-300 font-light max-w-2xl">
          Precision, passion, and uncompromising quality define our daily rhythm. 
          Every plate we serve is a curated canvas of fresh, locally-sourced ingredients 
          crafted to provide an unforgettable sensory experience.
        </p>
      </motion.section>

      {/* Split Image Layout */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 w-full p-2 md:p-4 bg-black"
      >
        <div className="h-80 md:h-[500px] overflow-hidden relative group rounded-sm">
          <img
            src="/about2.jpg"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            alt="Gourmet dish"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        <div className="h-80 md:h-[500px] overflow-hidden relative group rounded-sm">
          <img
            src="/about3.jpg"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            alt="Chef preparing food"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        </div>
      </motion.div>

      {/* Footer / Callout Banner */}
      <section className="py-20 px-6 text-center border-t border-neutral-900 bg-neutral-950 flex flex-col items-center">
        <h3 className="text-2xl font-serif tracking-wide text-neutral-200 mb-2">
          Ready to experience it yourself?
        </h3>
        <p className="text-sm text-neutral-500 tracking-wider uppercase">
          Reserve your table today
        </p>
      </section>
    </main>
  )
}