// Imágenes de productos
import classicSmash from "../products_img/img_ClassicSmash.png"
import afterDark from "../products_img/img_AfterDark.png"
import spicyNight from "../products_img/img_SpicyNight.png"

export const products = [
  {
    id: 1,
    name: "Classic Smash",
    image: classicSmash, // Imagen del producto
    description: "Doble carne smash, cheddar, cebolla caramelizada y salsa house.",
    price: 24.9,
    tag: "Más pedida",
  },
  {
    id: 2,
    name: "After Dark",
    image: afterDark, // Imagen del producto
    description: "Doble carne, bacon crispy, cheddar y salsa smoky.",
    price: 27.9,
    tag: "Nocturna",
  },
  {
    id: 3,
    name: "Spicy Night",
    image: spicyNight, // Imagen del producto
    description: "Doble carne, cheddar, jalapeños y spicy mayo.",
    price: 26.9,
    tag: "Picante",
  },
]