import { useState } from "react"

function CheckoutModal({ isOpen, onClose, cart }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    district: "",
    address: "",
    reference: "",
    paymentMethod: "Yape",
  })

  if (!isOpen) return null

  // Calcula el total del pedido
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  function handleChange(event) {
    const { name, value } = event.target

    setCustomer({
      ...customer,
      [name]: value,
    })
  }

  // Crea el texto del pedido y lo abre en WhatsApp
  function sendOrderToWhatsApp() {
    // Evita pedidos incompletos
    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.district.trim() ||
      !customer.address.trim()
    ) {
      alert("Completa nombre, celular, distrito y dirección antes de enviar el pedido.")
      return
    }

    // Evita enviar pedido sin productos
    if (cart.length === 0) {
      alert("Agrega al menos un producto al carrito.")
      return
    }

    const orderDetails = cart
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} - S/ ${(item.price * item.quantity).toFixed(2)}`
      )
      .join("\n")

    const message = `
🍔 NUEVO PEDIDO - NOX BURGERS

${orderDetails}

🟢 Total: S/ ${total.toFixed(2)}

👤 Cliente: ${customer.name}
📱 Celular: ${customer.phone}
📍 Distrito: ${customer.district}
🏠 Dirección: ${customer.address}
📝 Referencia: ${customer.reference || "Sin referencia"}
💳 Pago: ${customer.paymentMethod}
`

    const phoneNumber = "51999999999"

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <section className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-neutral-950 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-white">
            Confirmar pedido
          </h2>

          <button
            onClick={onClose}
            className="rounded-full bg-white/10 px-3 py-1 font-bold text-white"
          >
            ✕
          </button>
        </div>

        <form className="mt-6 space-y-4">
          <input
            name="name"
            value={customer.name}
            onChange={handleChange}
            type="text"
            placeholder="Nombre"
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            type="tel"
            placeholder="Celular"
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            name="district"
            value={customer.district}
            onChange={handleChange}
            type="text"
            placeholder="Distrito"
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            name="address"
            value={customer.address}
            onChange={handleChange}
            type="text"
            placeholder="Dirección exacta"
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <textarea
            name="reference"
            value={customer.reference}
            onChange={handleChange}
            placeholder="Referencia"
            rows="3"
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <select
            name="paymentMethod"
            value={customer.paymentMethod}
            onChange={handleChange}
            className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option>Yape</option>
            <option>Plin</option>
            <option>Efectivo</option>
          </select>

          <button
            type="button"
            onClick={sendOrderToWhatsApp}
            className="w-full rounded-full bg-yellow-400 px-5 py-3 font-black text-black transition hover:bg-yellow-300"
          >
            Enviar pedido por WhatsApp
          </button>
        </form>
      </section>
    </div>
  )
}

export default CheckoutModal