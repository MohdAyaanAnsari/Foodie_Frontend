import { createFileRoute, Outlet } from '@tanstack/react-router'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export const Route = createFileRoute('/public')({
  component: PublicLayout,
})

function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen  p-0 lg:p-10">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}