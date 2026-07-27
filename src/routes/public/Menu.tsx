import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/public/Menu')({
  component: Menu,
})

// Mock data: Replace with your API call
const allDishes = Array.from({ length: 27 }, (_, i) => ({
  id: i,
  name: `Dish ${i + 1}`,
  description: "A delicious description of this item that sounds very appetizing.",
  price: "$12.99",
  image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" 
}))

function Menu() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9
  const totalPages = Math.ceil(allDishes.length / itemsPerPage)

  const paginatedDishes = allDishes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handlePageChange = (newPage: number) => {
  // Update state first
  setCurrentPage(newPage);

  // Use setTimeout to ensure the scroll happens after the DOM has 
  // finished re-rendering with the new content
  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, 50); // 50ms delay is usually enough to guarantee the scroll triggers
};

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <h1 className="text-5xl font-serif mb-12 text-center">Our Menu</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedDishes.map((dish) => (
          <div 
            key={dish.id} 
            className="relative aspect-square w-full overflow-hidden rounded-lg group"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url(${dish.image})` }}
            />
            
            <div className="absolute inset-0 bg-black/60 transition-colors group-hover:bg-black/40" />

            {/* Card Content */}
            <div className="relative h-full flex flex-col justify-end p-6">
              <h3 className="text-xl font-bold font-serif mb-1">{dish.name}</h3>
              <p className="text-xs text-gray-300 mb-4 line-clamp-2">{dish.description}</p>
              
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold tracking-widest">{dish.price}</span>
                <button 
                  onClick={() => console.log(`Added ${dish.name} to cart`)}
                  className="bg-white text-black text-xs font-bold px-4 py-2 hover:bg-gray-200 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="mt-16 flex justify-center items-center gap-6">
        <button 
          disabled={currentPage === 1}
          onClick={() => {
            // setCurrentPage(p => p - 1)
            handlePageChange(currentPage - 1)
          }}
          className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-20"
        >
          Previous
        </button>
        <span className="font-serif">Page {currentPage} of {totalPages}</span>
        <button 
          disabled={currentPage === totalPages}
          onClick={() => {
            // setCurrentPage(p => p + 1)
            handlePageChange(currentPage + 1)  
          }
          }
          className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-20"
        >
          Next
        </button>
      </div>
    </main>
  )
}