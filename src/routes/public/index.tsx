import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/public/')({ component: App })

function App() {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen lg:h-[70vh] flex-col items-start justify-start gap-4">
      <div className="bg-black max-w-screen w-full md:w-sm p-8 py-25 text-white flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl font-serif">Taste the Tradition</h1>

        <p className="text-base leading-relaxed">
          We believe great food brings people together. Every dish at Fooodie is prepared with love, local ingredients, and a passion for authentic culinary craftsmanship.
        </p>

        <button className="border cursor-pointer border-white px-8 py-3 hover:bg-white hover:text-black transition-colors"
        onClick={()=> navigate({to: '/public/Menu'})}>
          View Menu
        </button>
      </div>
    </div>
  )
}


hello world