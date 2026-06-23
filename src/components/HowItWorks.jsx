function HowItWorks() {
  return (
    <section
      id="delivery"
      className="mx-auto max-w-7xl px-6 py-20"
    >
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
          Cómo pedir
        </p>

        <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
          Pide en menos de 1 minuto
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
          Diseñamos NOX para que pedir sea rápido y sin complicaciones.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">

        {/* Paso 1 */}
        <article className="rounded-[2rem] border border-white/10 bg-neutral-900 p-8">
          <div className="mb-5 text-5xl">🍔</div>

          <h3 className="text-2xl font-black text-white">
            Elige tu burger
          </h3>

          <p className="mt-3 text-neutral-400">
            Explora el menú y agrega tus favoritas al carrito.
          </p>
        </article>

        {/* Paso 2 */}
        <article className="rounded-[2rem] border border-white/10 bg-neutral-900 p-8">
          <div className="mb-5 text-5xl">📱</div>

          <h3 className="text-2xl font-black text-white">
            Completa tus datos
          </h3>

          <p className="mt-3 text-neutral-400">
            Dirección, referencia y método de pago.
          </p>
        </article>

        {/* Paso 3 */}
        <article className="rounded-[2rem] border border-white/10 bg-neutral-900 p-8">
          <div className="mb-5 text-5xl">🛵</div>

          <h3 className="text-2xl font-black text-white">
            Recíbelo caliente
          </h3>

          <p className="mt-3 text-neutral-400">
            Confirmamos tu pedido y lo llevamos hasta tu puerta.
          </p>
        </article>

      </div>
    </section>
  )
}

export default HowItWorks