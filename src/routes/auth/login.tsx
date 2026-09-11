import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import axios from 'axios'

import { loginUser } from '@/api/auth'

export const Route = createFileRoute('/auth/login')({
  component: Login,
})

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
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
  const [loading, setLoading] = useState(false)

  const [popup, setPopup] = useState<{
    open: boolean
    type: 'success' | 'error'
    message: string
  }>({
    open: false,
    type: 'success',
    message: '',
  })

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) return

    setLoading(true)

    try {
      await loginUser({
        email,
      })

      setPopup({
        open: true,
        type: 'success',
        message: 'OTP sent successfully to your email.',
      })
    } catch (error) {
      let message = 'Something went wrong. Please try again.'

      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message
      }

      setPopup({
        open: true,
        type: 'error',
        message,
      })
    } finally {
      setLoading(false)
    }
  }

  const handlePopupAction = () => {
    if (popup.type === 'success') {
      navigate({
        to: '/auth/verifyOtp',
        search: {
          email,
        },
      })
    } else {
      setPopup({
        open: false,
        type: 'error',
        message: '',
      })
    }
  }

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center md:p-4">

      {/* Login Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black w-full max-w-md p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10"
      >
        <motion.h1
          variants={childVariants}
          className="text-4xl font-serif"
        >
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
          <motion.div
            variants={childVariants}
            className="flex flex-col gap-1.5"
          >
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
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            type="submit"
            disabled={loading}
            className="mt-2 border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black transition-colors w-full uppercase tracking-wider text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </motion.button>
        </form>

        <motion.p
          variants={childVariants}
          className="text-xs text-gray-400 mt-2"
        >
          Don't have an account?{' '}

          <button
            onClick={() => navigate({ to: '/auth/Register' })}
            className="underline cursor-pointer hover:text-white transition-colors"
          >
            Create Account
          </button>
        </motion.p>
      </motion.div>


      {/* Custom Popup */}
      {popup.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-md rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-2xl"
          >

            {/* Icon */}
            <div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border text-2xl ${
                popup.type === 'success'
                  ? 'border-green-500 text-green-400'
                  : 'border-red-500 text-red-400'
              }`}
            >
              {popup.type === 'success' ? '✓' : '✕'}
            </div>


            {/* Title */}
            <h2 className="text-center text-2xl font-serif text-white">
              {popup.type === 'success'
                ? 'OTP Sent'
                : 'Login Failed'}
            </h2>


            {/* Message */}
            <p className="mt-3 text-center text-sm leading-6 text-gray-400">
              {popup.message}
            </p>


            {/* Action */}
            <button
              onClick={handlePopupAction}
              className="mt-6 w-full rounded border border-white px-4 py-3 text-sm uppercase tracking-wider transition hover:bg-white hover:text-black"
            >
              {popup.type === 'success' ? 'Continue' : 'Close'}
            </button>

          </motion.div>
        </div>
      )}

    </div>
  )
}