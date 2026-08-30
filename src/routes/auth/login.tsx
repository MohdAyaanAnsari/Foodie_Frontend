import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'

export const Route = createFileRoute('/auth/login')({ component: Login })

// TypeScript-safe Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1], // Custom snappy curve
      staggerChildren: 0.08,
    },
  },
}

const childVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // Trigger OTP sending logic here
    console.log('Sending OTP to:', email)

    // Navigate to /verify-otp with email in query search params
    navigate({
      to: '/auth/verifyOtp',
      search: { email },
    })
  }

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center md:p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black w-full max-w-md p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10"
      >
        <motion.h1 variants={childVariants} className="text-4xl font-serif">
          Welcome Back
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-base leading-relaxed text-gray-300"
        >
          Enter your email to receive a secure one-time verification code.
        </motion.p>

        <form
          onSubmit={handleSendOtp}
          className="w-full flex flex-col gap-5 text-left mt-2"
        >
          <motion.div variants={childVariants} className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-xs uppercase tracking-widest text-gray-400 font-medium"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
            />
          </motion.div>

          <motion.button
            variants={childVariants}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="mt-2 border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black transition-colors w-full uppercase tracking-wider text-sm font-medium"
          >
            Send OTP
          </motion.button>
        </form>

        <motion.p variants={childVariants} className="text-xs text-gray-400 mt-2">
          Don't have an account?{' '}
          <button
            onClick={() => navigate({ to: '/auth/Register' })}
            className="underline cursor-pointer hover:text-white transition-colors"
          >
            Create Account
          </button>
        </motion.p>
      </motion.div>
    </div>
  )
}