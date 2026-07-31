import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/auth/login')({ component: Login })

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
      <div className="bg-black w-full max-w-md p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10">
        <h1 className="text-4xl font-serif">Welcome Back</h1>

        <p className="text-base leading-relaxed text-gray-300">
          Enter your email to receive a secure one-time verification code.
        </p>

        <form onSubmit={handleSendOtp} className="w-full flex flex-col gap-5 text-left mt-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs uppercase tracking-widest text-gray-400 font-medium">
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
          </div>

          <button
            type="submit"
            className="mt-2 border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black transition-colors w-full uppercase tracking-wider text-sm font-medium"
          >
            Send OTP
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-2">
          Don't have an account?{' '}
          <button
            onClick={() => navigate({ to: '/auth/Register' })}
            className="underline cursor-pointer hover:text-white transition-colors"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  )
}

hello world