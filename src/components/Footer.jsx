export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-12">
        
        {/* Marca */}
        <div className="mb-8">
          <h2 className="text-3xl font-black text-white">
            NOX
          </h2>

          <p className="text-yellow-400">
            Late Night Burgers
          </p>
        </div>

        {/* Información */}
        <div className="grid gap-8 md:grid-cols-3">

          <div>
            <h3 className="mb-3 font-bold text-white">
              Horarios
            </h3>

            <p className="text-neutral-400">
              Viernes a Domingo
            </p>

            <p className="text-neutral-400">
              7PM - 2AM
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-white">
              Cobertura
            </h3>

            <p className="text-neutral-400">
              Jesús María
            </p>

            <p className="text-neutral-400">
              Lima, Perú
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-white">
              Contacto
            </h3>

            <p className="text-neutral-400">
              WhatsApp
            </p>

            <p className="text-neutral-400">
              Instagram
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-neutral-800 pt-6">
          <p className="text-sm text-neutral-500">
            © 2026 NOX Burgers. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  )
}