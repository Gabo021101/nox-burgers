import heroBurger from "../products_img/img_AfterDark.png"

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Glow de fondo */}
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-400/20 blur-3xl md:h-96 md:w-96" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center md:px-6 md:py-24">
        <div>
          {/* Estado operativo */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-xs font-bold text-green-400 md:text-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Abierto viernes a domingo · 7PM - 2AM
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-yellow-400 md:text-sm">
            NOX BURGERS
          </p>

          <h1 className="max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl md:text-7xl">
            Burgers nocturnas sin bajar la calidad.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 md:text-lg">
            Smash burgers calientes, jugosas y pensadas para llegar bien a tu casa.
            Pide rápido, sin registrarte y directo por WhatsApp.
          </p>

          {/* Botones */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-yellow-400 px-8 py-4 text-center font-black text-black transition hover:bg-yellow-300"
            >
              Ver menú
            </a>

            <a
              href="#delivery"
              className="rounded-full border border-white/20 px-8 py-4 text-center font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              Cómo pedir
            </a>
          </div>

          {/* Métricas rápidas */}
          <div className="mt-7 grid max-w-xl grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
              <p className="text-lg font-black text-white md:text-xl">15-30</p>
              <p className="text-[11px] text-neutral-400 md:text-xs">min aprox.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
              <p className="text-lg font-black text-white md:text-xl">Yape</p>
              <p className="text-[11px] text-neutral-400 md:text-xs">pago rápido</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
              <p className="text-lg font-black text-white md:text-xl">WhatsApp</p>
              <p className="text-[11px] text-neutral-400 md:text-xs">pedido directo</p>
            </div>
          </div>
        </div>

        {/* Imagen protagonista */}
        <div className="relative">
          <div className="absolute inset-0 rounded-[2.5rem] bg-yellow-400/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-yellow-400/20 bg-neutral-900 p-3 shadow-2xl md:rounded-[3rem] md:p-4">
            <img
              src={heroBurger}
              alt="After Dark Burger"
              className="aspect-square w-full rounded-[1.5rem] object-cover md:rounded-[2.2rem]"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-black/70 px-4 py-3 backdrop-blur md:bottom-8 md:left-8 md:rounded-3xl md:px-5 md:py-4">
              <p className="text-xs font-bold text-yellow-400 md:text-sm">
                Favorita nocturna
              </p>

              <p className="text-xl font-black text-white md:text-2xl">
                After Dark
              </p>

              <p className="text-xs text-neutral-300 md:text-sm">
                Bacon crispy · salsa smoky
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero