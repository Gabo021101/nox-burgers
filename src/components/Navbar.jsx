function Navbar() {
  const goToSection = (id) => {
    const section = document.getElementById(id)

    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80, // compensa el navbar sticky
        behavior: "smooth",
      })
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">

        {/* Marca */}
        <div>
          <p className="text-xl font-black tracking-wide text-white">
            NOX
          </p>

          <p className="text-xs text-yellow-400">
            Late Night Burgers
          </p>
        </div>

        {/* Navegación desktop */}
        <div className="hidden gap-8 text-sm text-neutral-300 md:flex">
          <button
            onClick={() => goToSection("menu")}
            className="transition hover:text-yellow-400"
          >
            Menú
          </button>

          <button
            onClick={() => goToSection("delivery")}
            className="transition hover:text-yellow-400"
          >
            Delivery
          </button>
        </div>

        {/* CTA principal */}
        <button
          onClick={() => goToSection("menu")}
          className="
            rounded-full
            bg-yellow-400
            px-4
            py-2
            font-bold
            text-black
            transition
            hover:bg-yellow-300
            md:px-5
          "
        >
          <span className="hidden sm:inline">
            Pedir ahora
          </span>

          <span className="sm:hidden">
            🍔 Pedir
          </span>
        </button>

      </nav>
    </header>
  )
}

export default Navbar