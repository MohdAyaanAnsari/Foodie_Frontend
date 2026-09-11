import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { registerUser } from '@/api/auth'
import axios from 'axios'

export const Route = createFileRoute('/auth/Register')({ component: Register })





// TypeScript-safe Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1], // Custom snappy curve matching Login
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

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    dob: '',
  })

  const [popup, setPopup] = useState<{
    open: boolean
    type: 'success' | 'error'
    message: string
  }>({
    open: false,
    type: 'success',
    message: '',
  })
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    email: '',
    dob: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    if (name === 'phone') {
      // Allow only digits and max 10 characters
      const phone = value.replace(/\D/g, '').slice(0, 10)

      setFormData((prev) => ({
        ...prev,
        phone,
      }))
      return
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = () => {
    const newErrors = {
      fullName: '',
      phone: '',
      email: '',
      dob: '',
    }

    let valid = true

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
      valid = false
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Enter a valid full name'
      valid = false
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits'
      valid = false
    }

    if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Enter a valid email address'
      valid = false
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required'
      valid = false
    } else {
      const dob = new Date(formData.dob)
      const today = new Date()

      if (dob > today) {
        newErrors.dob = 'Date of birth cannot be in the future'
        valid = false
      }
    }

    setErrors(newErrors)
    return valid
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      await registerUser({
        name: formData.fullName,
        mobile: formData.phone,
        email: formData.email,
        dob: formData.dob,
      })

      setPopup({
        open: true,
        type: 'success',
        message: 'OTP sent successfully.',
      })

      setTimeout(() => {
        navigate({
          to: '/auth/verifyOtp',
          search: {
            email: formData.email,
          },
        })
      }, 1500)
    } catch (error) {
      let message = 'Something went wrong.'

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

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center md:p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black w-full max-w-2xl p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10"
      >
        <motion.h1 variants={childVariants} className="text-4xl font-serif">
          Join the Family
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-base leading-relaxed text-gray-300 max-w-lg"
        >
          Enter your details below. We will send a 6-digit verification code to your email.
        </motion.p>

        {/* Registration Form */}
        <form onSubmit={handleSendOtp} className="w-full flex flex-col gap-6 text-left mt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="fullName" className="text-xs uppercase tracking-widest text-gray-400 font-medium">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
              )}
            </motion.div>

            {/* Phone Number */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-xs uppercase tracking-widest text-gray-400 font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]{10}"
                className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
              />

              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}

            </motion.div>

            {/* Email Address */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-gray-400 font-medium">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </motion.div>

            {/* Date of Birth */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="dob" className="text-xs uppercase tracking-widest text-gray-400 font-medium">
                Date of Birth
              </label>
              <input
                type="date"
                id="dob"
                name="dob"
                required
                value={formData.dob}
                onChange={handleChange}
                className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm scheme-dark"
              />
              {errors.dob && (
                <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
              )}
            </motion.div>
          </div>

          <motion.button
            variants={childVariants}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            type="submit"
            disabled={loading}
            className="mt-4 w-full cursor-pointer border border-white px-8 py-3 text-center uppercase tracking-wider text-sm font-medium transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Get OTP'}
          </motion.button>
        </form>

        <motion.p variants={childVariants} className="text-xs text-gray-400 mt-2">
          Already have an account?{' '}
          <button
            onClick={() => navigate({ to: '/auth/login' })}
            className="underline cursor-pointer hover:text-white transition-colors"
          >
            Sign In
          </button>
        </motion.p>
      </motion.div>

      {popup.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-md rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-2xl"
          >
            <div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border text-2xl ${popup.type === 'success'
                ? 'border-green-500 text-green-400'
                : 'border-red-500 text-red-400'
                }`}
            >
              {popup.type === 'success' ? '✓' : '✕'}
            </div>

            <h2 className="text-center text-2xl font-serif text-white">
              {popup.type === 'success'
                ? 'Registration Successful'
                : 'Registration Failed'}
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-400">
              {popup.message}
            </p>

            <button
              onClick={() => {
                if (popup.type === 'success') {
                  navigate({
                    to: '/auth/verifyOtp',
                    search: {
                      email: formData.email,
                    },
                  })
                } else {
                  setPopup({
                    open: false,
                    type: 'error',
                    message: '',
                  })
                }
              }}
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
