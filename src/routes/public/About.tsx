import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'

export const Route = createFileRoute('/public/About')({
  component: About,
})

// Reusable TypeScript-safe variants
const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

const imageScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

function About() {

  useEffect(() => {
    document.title = "About | Foodie | Taste the Tradition"
  }, []);

  return (
    <main className="w-full">
      {/* Text Section 1 */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="bg-black text-white p-12 text-center flex flex-col items-center"
      >
        <h2 className="text-2xl font-serif mb-4">Our Story</h2>
        <p className="max-w-xl text-sm leading-relaxed opacity-80">
          Our journey began in a small kitchen with a big vision. We strive to bring
          authentic, farm-to-table flavors to your neighborhood.
        </p>
      </motion.section>

      {/* Image Band 1 */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="w-full h-[40vh] overflow-hidden"
      >
        <img src="/about1.jpg" className="w-full h-full object-cover" alt="Delicious food" />
      </motion.div>

      {/* Text Section 2 */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="bg-black text-white p-12 text-center flex flex-col items-center"
      >
        <h2 className="text-2xl font-serif mb-4">In the Kitchen</h2>
        <p className="max-w-xl text-sm leading-relaxed opacity-80">
          Precision, passion, and the finest local ingredients define our process.
          Every plate we serve is a testament to culinary excellence.
        </p>
      </motion.section>

      {/* Image Band 2 (Split Layout) */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="flex w-full h-75 md:h-100"
      >
        {/* Left Image */}
        <div className="w-1/2 h-full overflow-hidden">
          <img
            src="/about2.jpg"
            className="w-full h-full object-cover"
            alt="Gourmet dish"
          />
        </div>

        {/* Right Image */}
        <div className="w-1/2 h-full overflow-hidden">
          <img
            src="/about3.jpg"
            className="w-full h-full object-cover"
            alt="Chef preparing food"
          />
        </div>
      </motion.div>

      <section className="bg-black text-white p-6 text-center flex flex-col items-center" />
    </main>
  )
}