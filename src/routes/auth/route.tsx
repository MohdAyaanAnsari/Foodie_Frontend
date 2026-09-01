import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center">
      {/* Back to Home Button */}
      <div className="absolute top-4 left-4 z-10 md:top-8 md:left-8">
        <Link
          to="/public"
          className="group inline-flex items-center gap-2 bg-black px-4 py-2 text-xs uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black"
        >
          <span className="text-sm transition-transform group-hover:-translate-x-1">←</span>
          <span className='hidden md:block'>Home</span>
        </Link>
      </div>

      {/* Centered container specifically for login/register */}
      <main className="w-full flex justify-center">
        <Outlet />
      </main>
    </div>
  )
}