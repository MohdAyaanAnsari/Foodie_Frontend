import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/public/Cart')({
  component: Cart,
})

function Cart() {
  // Mock data for cart items
  const cartItems = [
    { id: 1, name: "Gourmet Dish 1", price: 14.99, qty: 1 },
    { id: 2, name: "Gourmet Dish 2", price: 18.50, qty: 2 },
  ]

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif mb-12">Your Cart</h1>

        {/* Cart Items List */}
        <div className="space-y-6 mb-12">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b border-white/10 pb-6">
              <div>
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-sm text-gray-400">Qty: {item.qty}</p>
              </div>
              <span className="font-bold">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Totals Section */}
        <div className="bg-white/5 p-8 rounded-lg">
          <div className="flex justify-between mb-4">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-8 font-bold text-xl">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <button className="w-full bg-white text-black py-4 font-bold hover:bg-gray-200 transition">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </main>
  )
}