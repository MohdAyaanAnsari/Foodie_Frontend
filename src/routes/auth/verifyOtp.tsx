import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { verifyOtp } from '#/api/auth'

// Define expected search parameters for type safety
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

// TypeScript-safe Animation Variants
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

// Helper function to mask email (e.g., "ayaan@example.com" -> "a***n@example.com")
function maskEmail(email: string) {
  if (!email || !email.includes('@')) return email
  const [name, domain] = email.split('@')
  if (name.length <= 2) return `${name[0]}*@${domain}`
  const maskedName = `${name[0]}${'*'.repeat(name.length - 2)}${name[name.length - 1]}`
  return `${maskedName}@${domain}`
}

function VerifyOtp() {
  const navigate = useNavigate()
  const { email } = Route.useSearch()

  // 6 separate character inputs
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(''))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Handle keypress & auto-advance
  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return // Numbers only

    const newDigits = [...otpDigits]
    // Take only the last entered digit
    newDigits[index] = value.slice(-1)
    setOtpDigits(newDigits)

    // Move focus to next input if digit entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  // Handle backspace navigation
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // Handle pasting full 6-digit OTP
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').trim().slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const digits = pastedData.split('')
    const newDigits = [...otpDigits]

    digits.forEach((digit, i) => {
      if (i < 6) newDigits[i] = digit
    })

    setOtpDigits(newDigits)
    // Focus last pasted or next empty slot
    const targetIndex = Math.min(digits.length, 5)
    inputRefs.current[targetIndex]?.focus()
  }

  const handleVerify = async (e: React.FormEvent) => {
  e.preventDefault();

  const fullOtp = otpDigits.join("");

  if (fullOtp.length !== 6) return;

  try {
    const response = await verifyOtp({
      email,
      otp: fullOtp,
    });

    if (!response.success) {
      alert(response.message);
      return;
    }

    navigate({
      to: "/public/Menu",
    });
  } catch (error: any) {
    console.error(error);

    alert(
      error?.response?.data?.message ||
      "OTP verification failed"
    );
  }
};

  const isComplete = otpDigits.join('').length === 6

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black w-full max-w-md p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10"
      >
        <motion.h1 variants={childVariants} className="text-4xl font-serif">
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

        <form onSubmit={handleVerify} className="w-full flex flex-col gap-6 text-left mt-2">
          <motion.div variants={childVariants} className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-medium text-center">
              Verification Code
            </label>

            {/* Modern 6-Segment Digit Inputs */}
            <div className="flex items-center justify-between gap-2 my-2" onPaste={handlePaste}>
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
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-12 h-14 bg-transparent border border-white/40 text-center font-mono text-2xl font-semibold text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
              ))}
            </div>
          </motion.div>

          <motion.div variants={childVariants} className="flex flex-col gap-3">
            <motion.button
              whileHover={isComplete ? { scale: 1.01 } : {}}
              whileTap={isComplete ? { scale: 0.98 } : {}}
              type="submit"
              disabled={!isComplete}
              className="border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white disabled:cursor-not-allowed transition-colors w-full uppercase tracking-wider text-sm font-medium"
            >
              Verify & Sign In
            </motion.button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="text-xs text-gray-400 underline hover:text-white transition-colors text-center cursor-pointer"
            >
              Change Email
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  )
}