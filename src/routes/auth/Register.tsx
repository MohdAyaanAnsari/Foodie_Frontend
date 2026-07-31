import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/auth/Register')({ component: Register })

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    dob: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.email) return

    // Trigger sending OTP logic here
    console.log('Sending OTP for registration:', formData)

    // Redirect to the dedicated /auth/verifyOtp page with email search param
    navigate({
      to: '/auth/verifyOtp',
      search: { email: formData.email },
    })
  }

  return (
    <div className="flex min-h-screen lg:min-h-[70vh] flex-col items-center justify-center md:p-4">
      <div className="bg-black w-full max-w-2xl p-8 md:p-12 text-white flex flex-col items-center text-center gap-6 border border-white/10">
        <h1 className="text-4xl font-serif">Join the Family</h1>

        <p className="text-base leading-relaxed text-gray-300 max-w-lg">
          Enter your details below. We will send a 6-digit verification code to your email.
        </p>

        {/* Registration Form */}
        <form onSubmit={handleSendOtp} className="w-full flex flex-col gap-6 text-left mt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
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
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5">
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
                placeholder="+1 (555) 000-0000"
                className="bg-transparent border border-white px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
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
            </div>

            {/* Date of Birth */}
            <div className="flex flex-col gap-1.5">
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
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 border cursor-pointer border-white px-8 py-3 text-center hover:bg-white hover:text-black transition-colors w-full uppercase tracking-wider text-sm font-medium"
          >
            Get OTP
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-2">
          Already have an account?{' '}
          <button
            onClick={() => navigate({ to: '/auth/login' })}
            className="underline cursor-pointer hover:text-white transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}

hello world