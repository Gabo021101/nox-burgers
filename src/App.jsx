import { useEffect, useState } from "react"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Benefits from "./components/Benefits"
import MenuSection from "./components/MenuSection"
import HowItWorks from "./components/HowItWorks"
import CartSidebar from "./components/CartSidebar"
import CheckoutModal from "./components/CheckoutModal"
import Footer from "./components/Footer"

function App() {
  // Carrito recuperado desde localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("nox-cart")
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Control del carrito lateral
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Control del checkout
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  // Guarda el carrito cuando cambia
  useEffect(() => {
    localStorage.setItem("nox-cart", JSON.stringify(cart))
  }, [cart])

  // Agrega producto y abre el carrito automáticamente
  function addToCart(product) {
    const productInCart = cart.find((item) => item.id === product.id)

    if (productInCart) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      setCart(updatedCart)
      setIsCartOpen(true)
      return
    }

    setCart([...cart, { ...product, quantity: 1 }])
    setIsCartOpen(true)
  }

  // Resta cantidad o elimina producto
  function removeFromCart(productId) {
    const updatedCart = cart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)

    setCart(updatedCart)
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <Navbar />
      <Hero />
      <Benefits />

      <MenuSection addToCart={addToCart} />

      <HowItWorks />

      <CartSidebar
        cart={cart}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        openCheckout={() => setIsCheckoutOpen(true)}
        isOpen={isCartOpen}
        setIsOpen={setIsCartOpen}
      />

      <CheckoutModal
        cart={cart}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <Footer />
    </main>
  )
}

export default App