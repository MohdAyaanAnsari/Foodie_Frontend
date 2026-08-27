import { FaTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa'
import { motion, type  Variants } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  // Container variant to stagger column animations
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        staggerChildren: 0.15,
      },
    },
  }

  // Individual item entrance variant
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5 } 
    },
  }

  // Social icons hover animation
  const socialIconVariants: Variants = {
    hover: { 
      scale: 1.2, 
      rotate: 5,
      transition: { type: 'spring', stiffness: 300 } 
    },
    tap: { scale: 0.9 },
  }

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="mt-20 border-t border-[var(--line)] px-4 pb-10 pt-10 text-white bg-black"
    >
      {/* Top Section: Three-column layout */}
      <div className="page-wrap grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
        <motion.div variants={itemVariants}>
          <p className="m-0 text-sm text-gray-300">Mon - Fri: 11am - 10pm</p>
          <p className="m-0 text-sm text-gray-300">Sat - Sun: 11am - 12am</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="m-0 text-sm text-gray-300">500 Terry Francine Street</p>
          <p className="m-0 text-sm text-gray-300">San Francisco, CA 94158</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="m-0 mb-3 font-bold text-white tracking-wide">Follow Us</p>
          <div className="flex justify-center gap-5 text-gray-400">
            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              variants={socialIconVariants}
              whileHover="hover"
              whileTap="tap"
              className="hover:text-white transition-colors"
            >
              <FaTwitter size={20} />
            </motion.a>
            <motion.a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              variants={socialIconVariants}
              whileHover="hover"
              whileTap="tap"
              className="hover:text-white transition-colors"
            >
              <FaFacebookF size={20} />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              variants={socialIconVariants}
              whileHover="hover"
              whileTap="tap"
              className="hover:text-white transition-colors"
            >
              <FaInstagram size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section: Copyright */}
      <motion.div variants={itemVariants} className="mt-12 text-center text-xs text-gray-400">
        <p className="m-0">
          &copy; {year} by Melina. Powered and secured by Wix
        </p>
      </motion.div>
    </motion.footer>
  )
}