// import { createFileRoute } from '@tanstack/react-router'

// export const Route = createFileRoute('/OrderOnline')({
//   component: OrderOnline,
// })

// const categories = ["Starters", "Main Courses", "Desserts", "Beverages"]

// function OrderOnline() {
//   return (
//     <main className="min-h-screen bg-black text-white p-8 md:p-16">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-5xl font-serif mb-8">Order Online</h1>
//         <p className="text-gray-400 mb-12">Select your favorites and get them delivered to your door.</p>

//         {/* Category Navigation */}
//         <div className="flex gap-6 mb-12 border-b border-white/10 pb-4 overflow-x-auto">
//           {categories.map((cat) => (
//             <button key={cat} className="text-sm tracking-widest uppercase hover:text-white text-gray-500 transition-colors">
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Product Grid - Reusing the card style from Menu */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {[1, 2, 3, 4, 5, 6].map((item) => (
//             <div key={item} className="relative aspect-square w-full overflow-hidden rounded-lg group">
//               <div 
//                 className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
//                 style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500')` }}
//               />
//               <div className="absolute inset-0 bg-black/60 transition-colors group-hover:bg-black/40" />
              
//               <div className="relative h-full flex flex-col justify-end p-6">
//                 <h3 className="text-xl font-bold font-serif mb-1">Gourmet Dish {item}</h3>
//                 <div className="flex justify-between items-center mt-2">
//                   <span className="text-sm font-bold tracking-widest">$14.99</span>
//                   <button className="bg-white text-black text-xs font-bold px-4 py-2 hover:bg-gray-200 transition">
//                     Add
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Floating Cart Summary (Fixed at bottom) */}
//         <div className="fixed bottom-0 left-0 w-full bg-white text-black p-4 flex justify-between items-center px-8 border-t border-black/10">
//           <span className="font-bold">3 items in cart</span>
//           <button className="bg-black text-white px-8 py-2 font-bold hover:bg-gray-800 transition">
//             Checkout
//           </button>
//         </div>
//       </div>
//     </main>
//   )
// }