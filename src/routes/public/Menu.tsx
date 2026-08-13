import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/public/Menu')({
  component: MenuCategories,
})

// Mock data: Represents menu categories instead of individual dishes
const allCategories = [
  { id: 1, name: "Appetizers", itemCount: "12 Items", description: "Crispy starters, light bites, and shared plates to kick off your meal.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 2, name: "Main Courses", itemCount: "18 Items", description: "Hearty entrees, grilled meats, and artisanal pasta curated by our chef.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 3, name: "Desserts", itemCount: "8 Items", description: "Decadent sweets, house-made pastries, and refreshing seasonal confections.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 4, name: "Signature Cocktails", itemCount: "15 Items", description: "Craft mixology, vintage spirits, and unique flavor fusions.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 5, name: "Wine Selection", itemCount: "34 Items", description: "Curated red, white, and sparkling options from world-class vineyards.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 6, name: "Soups & Salads", itemCount: "10 Items", description: "Fresh greens, seasonal vegetables, and comforting house-simmered broths.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  // Adding extra mock elements to preserve pagination capabilities
  ...Array.from({ length: 15 }, (_, i) => ({
    id: i + 7,
    name: `Specialty Category ${i + 1}`,
    itemCount: `${Math.floor(Math.random() * 15) + 5} Items`,
    description: "Explore our curated selection of fine seasonal offerings.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" 
  }))
]

function MenuCategories() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6 // Reduced from 9 since categories are typically broader sections
  const totalPages = Math.ceil(allCategories.length / itemsPerPage)

  const paginatedCategories = allCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 50);
  };

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <h1 className="text-5xl font-serif mb-4 text-center">Menu Categories</h1>
      <p className="text-gray-400 text-center mb-12 max-w-md mx-auto font-light">
        Select a category to explore our exceptional culinary selections.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedCategories.map((category) => (
          <div 
            key={category.id} 
            className="relative aspect-[4/3] w-full overflow-hidden rounded-lg group cursor-pointer"
            onClick={() => console.log(`Navigating to ${category.name} details`)}
          >
            {/* Background Image Layer */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${category.image})` }}
            />
            
            {/* Overlay Layer */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity group-hover:opacity-90" />

            {/* Category Info Content */}
            <div className="relative h-full flex flex-col justify-end p-6">
              <span className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                {category.itemCount}
              </span>
              <h3 className="text-2xl font-bold font-serif mb-2 tracking-wide group-hover:text-gray-200 transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                {category.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-16 flex justify-center items-center gap-6">
          <button 
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-20"
          >
            Previous
          </button>
          <span className="font-serif text-sm">Page {currentPage} of {totalPages}</span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-20"
          >
            Next
          </button>
        </div>
      )}
    </main>
  )
}