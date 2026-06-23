function ProductCard({ product, addToCart }) {
  return (
    <article className="group rounded-[2rem] border border-white/10 bg-neutral-900 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400/40 hover:shadow-2xl hover:shadow-yellow-400/10">
      <div className="aspect-square overflow-hidden rounded-[1.5rem] bg-neutral-800">
        {/* Muestra la imagen real del producto */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="mt-5">
        <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-400">
          {product.tag}
        </span>

        <h3 className="mt-4 text-2xl font-black text-white">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
          {product.description}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-2xl font-black text-yellow-400">
            S/ {product.price}
          </p>

          {/* Envía este producto al carrito */}
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-yellow-400 px-5 py-2 font-bold text-black transition hover:bg-yellow-300"
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard