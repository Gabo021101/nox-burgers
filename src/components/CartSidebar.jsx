function CartSidebar({
  cart,
  addToCart,
  removeFromCart,
  openCheckout,
  isOpen,
  setIsOpen,
}) {
  // Cantidad total de unidades
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  // Subtotal del pedido
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <>
      {/* CTA flotante: solo aparece si hay productos y el drawer está cerrado */}
      {cart.length > 0 && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-yellow-400 px-6 py-4 font-black text-black shadow-2xl transition hover:bg-yellow-300"
        >
          🛒 Finalizar pedido · S/ {subtotal.toFixed(2)}
        </button>
      )}

      {/* Drawer lateral */}
      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-md border-l border-white/10 bg-neutral-950 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col p-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <h2 className="text-2xl font-black text-white">
                Tu pedido ({totalItems})
              </h2>

              <p className="text-sm text-neutral-400">
                Revisa tu orden antes de confirmar
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-white/10 px-3 py-1 font-bold text-white transition hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          {/* Productos */}
          <div className="flex-1 overflow-y-auto py-5">
            {cart.length === 0 ? (
              <p className="text-sm text-neutral-400">
                Aún no agregas productos.
              </p>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-neutral-900 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-black text-white">
                          {item.name}
                        </p>

                        <p className="text-sm text-neutral-400">
                          S/ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Mini imagen del producto */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-xl object-cover"
                      />
                    </div>

                    {/* Cantidad */}
                    <div className="mt-4 flex items-center justify-between">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="h-9 w-9 rounded-full bg-white/10 font-bold text-white transition hover:bg-red-500"
                      >
                        -
                      </button>

                      <span className="font-black text-white">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => addToCart(item)}
                        className="h-9 w-9 rounded-full bg-yellow-400 font-bold text-black transition hover:bg-yellow-300"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resumen */}
          <div className="border-t border-white/10 pt-5">
            <h3 className="mb-4 text-lg font-black text-white">
              Resumen
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-neutral-300">
                <span>Subtotal</span>
                <span>S/ {subtotal.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-neutral-300">
                <span>Delivery</span>
                <span>Por confirmar</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-lg font-bold text-white">
                Total
              </span>

              <span className="text-2xl font-black text-yellow-400">
                S/ {subtotal.toFixed(2)}
              </span>
            </div>

            <button
              onClick={openCheckout}
              disabled={cart.length === 0}
              className="mt-5 w-full rounded-full bg-yellow-400 px-5 py-4 font-black text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Continuar con datos
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default CartSidebar