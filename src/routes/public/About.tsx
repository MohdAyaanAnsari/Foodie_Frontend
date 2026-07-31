import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/public/About')({
  component: About,
})

function About() {
  return (
    <main className="w-full">
      {/* Text Section 1 */}
      <section className="bg-black text-white p-12 text-center flex flex-col items-center">
        <h2 className="text-2xl font-serif mb-4">Our Story</h2>
        <p className="max-w-xl text-sm leading-relaxed opacity-80">
          Our journey began in a small kitchen with a big vision. We strive to bring
          authentic, farm-to-table flavors to your neighborhood.
        </p>
      </section>

      {/* Image Band 1 */}
      <div className="w-full h-[40vh] overflow-hidden">
        <img src="/about1.jpg" className="w-full h-full object-cover" alt="Delicious food" />
      </div>

      {/* Text Section 2 */}
      <section className="bg-black text-white p-12 text-center flex flex-col items-center">
        <h2 className="text-2xl font-serif mb-4">In the Kitchen</h2>
        <p className="max-w-xl text-sm leading-relaxed opacity-80">
          Precision, passion, and the finest local ingredients define our process.
          Every plate we serve is a testament to culinary excellence.
        </p>
      </section>

      {/* Image Band 2 (Split Layout) */}
      <div className="flex w-full h-[300px] md:h-[400px]">
        {/* Left Image: Takes up 50% width, stays side-by-side */}
        <div className="w-1/2 h-full">
          <img
            src="/about2.jpg"
            className="w-full h-full object-cover"
            alt="Gourmet dish"
          />
        </div>

        {/* Right Image: Takes up 50% width, stays side-by-side */}
        <div className="w-1/2 h-full">
          <img
            src="/about3.jpg"
            className="w-full h-full object-cover"
            alt="Chef preparing food"
          />
        </div>
      </div>
      <section className="bg-black text-white p-6 text-center flex flex-col items-center">
        
      </section>
    </main>
  )
}

hello world
