import { products } from "../data/products"
import ProductCard from "./ProductCard"

function MenuSection({ addToCart }) {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
          Menú
        </p>

        <h2 className="mt-3 text-4xl font-black text-white md:text-5xl">
          Nuestras burgers
        </h2>

        <p className="mt-4 max-w-2xl text-neutral-400">
          Pocas opciones, bien hechas y pensadas para llegar perfectas a tu casa.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default MenuSection