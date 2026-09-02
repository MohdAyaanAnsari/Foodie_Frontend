import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import axios from 'axios'

import { verifyOtp } from '#/api/auth'

type VerifyOtpSearch = {
  email: string
}

export const Route = createFileRoute('/auth/verifyOtp')({
  component: VerifyOtp,

  validateSearch: (search: Record<string, unknown>): VerifyOtpSearch => {
    return {
      email: (search.email as string) || '',
    }
  },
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
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
}

function maskEmail(email: string) {
  if (!email || !email.includes('@')) return email

  const [name, domain] = email.split('@')

  if (name.length <= 2) {
    return `${name[0]}*@${domain}`
  }

  const maskedName = `${name[0]}${'*'.repeat(
    name.length - 2
  )}${name[name.length - 1]}`

  return `${maskedName}@${domain}`
}

function VerifyOtp() {
  const navigate = useNavigate()
  const { email } = Route.useSearch()

  const [otpDigits, setOtpDigits] = useState<string[]>(
    Array(6).fill('')
  )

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

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Handle OTP input
  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newDigits = [...otpDigits]

    newDigits[index] = value.slice(-1)

    setOtpDigits(newDigits)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  // Handle backspace
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      e.key === 'Backspace' &&
      !otpDigits[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()

    const pastedData = e.clipboardData
      .getData('text')
      .trim()
      .slice(0, 6)

    if (!/^\d+$/.test(pastedData)) return

    const digits = pastedData.split('')
    const newDigits = [...otpDigits]

    digits.forEach((digit, i) => {
      if (i < 6) {
        newDigits[i] = digit
      }
    })

    setOtpDigits(newDigits)

    const targetIndex = Math.min(digits.length, 5)

    inputRefs.current[targetIndex]?.focus()
  }

  // Verify OTP
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()

    const fullOtp = otpDigits.join('')

    if (fullOtp.length !== 6) return

    try {
      setLoading(true)

      const response = await verifyOtp({
        email,
        otp: fullOtp,
      })

      if (!response.success) {
        setPopup({
          open: true,
          type: 'error',
          message: response.message || 'Invalid OTP.',
        })

        return
      }

      setPopup({
        open: true,
        type: 'success',
        message: 'Your OTP has been verified successfully.',
      })

    } catch (error) {
      console.error(error)

      let message = 'OTP verification failed. Please try again.'

      if (axios.isAxiosError(error)) {
        message =
          error.response?.data?.message || message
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
        to: '/public/Menu',
      })
    } else {
      setPopup({
        open: false,
        type: 'error',
        message: '',
      })
    }
  }

  const isComplete =
    otpDigits.join('').length === 6

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center p-4">

      {/* OTP Card */}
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
          Enter OTP
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-base leading-relaxed text-gray-300"
        >
          We sent a 6-digit verification code to{' '}

          <span className="font-mono text-white font-semibold underline decoration-white/40">
            {maskEmail(email || '')}
          </span>
        </motion.p>


        <form
          onSubmit={handleVerify}
          className="w-full flex flex-col gap-6 text-left mt-2"
        >

          {/* Verification Code */}
          <motion.div
            variants={childVariants}
            className="flex flex-col gap-2"
          >

            <label className="text-xs uppercase tracking-widest text-gray-400 font-medium text-center">
              Verification Code
            </label>

            <div
              className="flex items-center justify-between gap-2 my-2"
              onPaste={handlePaste}
            >
              {otpDigits.map((digit, idx) => (
                <motion.input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el
                  }}
                  whileFocus={{ scale: 1.05 }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handleChange(idx, e.target.value)
                  }
                  onKeyDown={(e) =>
                    handleKeyDown(idx, e)
                  }
                  disabled={loading}
                  className="w-12 h-14 bg-transparent border border-white/40 text-center font-mono text-2xl font-semibold text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all disabled:opacity-50"
                />
              ))}
            </div>
          </motion.div>


          {/* Buttons */}
          <motion.div
            variants={childVariants}
            className="flex flex-col gap-3"
          >

            <motion.button
              whileHover={
                isComplete && !loading
                  ? { scale: 1.01 }
                  : {}
              }
              whileTap={
                isComplete && !loading
                  ? { scale: 0.98 }
                  : {}
              }
              type="submit"
              disabled={!isComplete || loading}
              className="border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white disabled:cursor-not-allowed transition-colors w-full uppercase tracking-wider text-sm font-medium"
            >
              {loading
                ? 'Verifying...'
                : 'Verify & Sign In'}
            </motion.button>


            <button
              type="button"
              onClick={() => window.history.back()}
              disabled={loading}
              className="text-xs text-gray-400 underline hover:text-white transition-colors text-center cursor-pointer disabled:opacity-50"
            >
              Change Email
            </button>

          </motion.div>
        </form>
      </motion.div>


      {/* Custom Popup */}
      {popup.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
            }}
            transition={{
              duration: 0.25,
            }}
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
              {popup.type === 'success'
                ? '✓'
                : '✕'}
            </div>


            {/* Title */}
            <h2 className="text-center text-2xl font-serif text-white">
              {popup.type === 'success'
                ? 'Verification Successful'
                : 'Verification Failed'}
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
              {popup.type === 'success'
                ? 'Continue'
                : 'Close'}
            </button>

          </motion.div>
        </div>
      )}

    </div>
  )
}