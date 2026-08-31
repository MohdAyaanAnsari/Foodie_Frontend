import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'

export const Route = createFileRoute('/public/')({ component: App })



// Explicitly type with `Variants`
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: 'easeOut' } 
  },
}

function App() {
  const navigate = useNavigate();

  useEffect(()=>{
    document.title = "Home | Foodie | Taste the Tradition"
  },[]);


  return (
    <div className="flex h-screen lg:h-[70vh] flex-col items-start justify-start gap-4">
      {/* Animated Main Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black max-w-screen w-full md:w-sm p-8 py-25 text-white flex flex-col items-center text-center gap-6"
      >
        <motion.h1 variants={itemVariants} className="text-4xl font-serif">
          Taste the Tradition
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base leading-relaxed">
          We believe great food brings people together. Every dish at Fooodie is prepared with love, local ingredients, and a passion for authentic culinary craftsmanship.
        </motion.p>

        {/* Animated Button with Micro-interactions */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="border cursor-pointer border-white px-8 py-3 hover:bg-white hover:text-black transition-colors"
          onClick={() => navigate({ to: '/public/Menu' })}
        >
          View Menu
        </motion.button>
      </motion.div>
    </div>
  )
}