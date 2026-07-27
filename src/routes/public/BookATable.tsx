import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/public/BookATable')({
  component: BookATable,
})

function BookATable() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* 1. Reservation Header */}
      <section className="py-20 px-8 text-center border-b border-white/10">
        <h1 className="text-4xl font-serif mb-6">Reserve a Table</h1>
        <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
          <select className="bg-transparent border border-white/30 p-3 px-6 text-white w-full sm:w-auto">
            <option>2 guests</option>
            <option>3 guests</option>
            <option>4+ guests</option>
          </select>
          <input type="date" className="bg-transparent border border-white/30 p-3 px-6 text-white w-full sm:w-auto" />
          <input type="time" className="bg-transparent border border-white/30 p-3 px-6 text-white w-full sm:w-auto" />
          <button className="bg-white text-black px-8 py-3 font-bold hover:bg-gray-200">Find a Table</button>
        </div>
      </section>

      {/* 2. Full Width Image Divider */}
      <div className="h-[40vh] w-full bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b')] bg-cover bg-center" />

      {/* 3. Contact Section (This is what scrolls to the bottom) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 p-8 md:p-24">
        <div>
          <h2 className="text-3xl font-serif mb-6">We would love to hear from you</h2>
          <p className="text-gray-400">Tel: (123) 456-7890</p>
          <p className="text-gray-400">info@fooodie.com</p>
          <p className="text-gray-400 mt-4">500 Terry Francois Street<br/>San Francisco, CA 94158</p>
        </div>

        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="bg-transparent border-b border-white/30 pb-2 focus:outline-none" />
            <input type="text" placeholder="Last Name" className="bg-transparent border-b border-white/30 pb-2 focus:outline-none" />
          </div>
          <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-white/30 pb-2 focus:outline-none" />
          <input type="text" placeholder="Subject" className="w-full bg-transparent border-b border-white/30 pb-2 focus:outline-none" />
          <textarea placeholder="Leave us a message..." className="w-full bg-transparent border-b border-white/30 pb-2 focus:outline-none h-24" />
          <button className="border border-white px-12 py-3 hover:bg-white hover:text-black transition">Submit</button>
        </form>
      </section>

      {/* 4. Placeholder for Map */}
      <div className="h-64 w-full bg-gray-900 flex items-center justify-center border-t border-white/10">
        <p className="text-gray-500 italic">[ Map Integration Here ]</p>
      </div>
    </main>
  )
}