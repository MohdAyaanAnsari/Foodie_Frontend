import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="flex h-screen lg:h-[70vh] flex-col items-start justify-start gap-4">

        <div>

            vnvjknfnjbdfh 


            
        </div>
      <div className="bg-black max-w-screen w-full md:w-sm p-8 py-25 text-white flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl font-serif">Taste the Tradition</h1>

        <p className="text-base leading-relaxed">
          We believe great food brings people together. Every dish at Fooodie is prepared with love, local ingredients, and a passion for authentic culinary craftsmanship.
        </p>

        <button className="border border-white px-8 py-3 hover:bg-white hover:text-black transition-colors">
          View Menu
        </button>
        <Header classNAme="sticky top-1">
            <h2>
                hello hey there 


            </h2>
        </Header>
      </div>
    </div>
  )
}
