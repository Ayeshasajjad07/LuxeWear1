import { useMemo, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "./data";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Posts from "./pages/Posts";

function AnimatedRoutes({ onAdd, cart, updateQuantity, removeItem }) {
  const location = useLocation();
  const women = products.filter(p => p.category === "Women");
  const men = products.filter(p => p.category === "Men");
  const kids = products.filter(p => p.category === "Kids");
  return <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28 }}>
    <Routes location={location}>
      <Route path="/" element={<Home products={products} onAdd={onAdd} />} />
      <Route path="/women" element={<Collection title="Women" eyebrow="THE WOMEN'S EDIT" description="Easy pieces, thoughtful details and effortless everyday style." products={women} onAdd={onAdd} />} />
      <Route path="/men" element={<Collection title="Men" eyebrow="THE MEN'S EDIT" description="Versatile essentials with a clean, confident point of view." products={men} onAdd={onAdd} />} />
      <Route path="/kids" element={<Collection title="Kids" eyebrow="THE LITTLE EDIT" description="Comfort-first favourites for little everyday adventures." products={kids} onAdd={onAdd} />} />
      <Route path="/product/:id" element={<ProductDetails products={products} onAdd={onAdd} />} />
      <Route path="/cart" element={<Cart cart={cart} updateQuantity={updateQuantity} removeItem={removeItem} />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/posts" element={<Posts />} />
      <Route path="*" element={<section className="section container"><h1>Page not found.</h1></section>} />
    </Routes>
  </motion.div></AnimatePresence>;
}

export default function App() {
  const [cart, setCart] = useState([]);
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  function addToCart(product, size) {
    setCart(old => {
      const found = old.find(i => i.id === product.id && i.size === size);
      return found ? old.map(i => i.id === product.id && i.size === size ? { ...i, quantity: i.quantity + 1 } : i) : [...old, { ...product, size, quantity: 1 }];
    });
  }
  function updateQuantity(id, size, quantity) {
    if (quantity < 1) return;
    setCart(old => old.map(i => i.id === id && i.size === size ? { ...i, quantity } : i));
  }
  function removeItem(id, size) { setCart(old => old.filter(i => !(i.id === id && i.size === size))); }
  return <div className="app-shell">
    <div className="announcement">A MORE CONSIDERED WARDROBE · COMPLIMENTARY STYLE, EVERY DAY</div>
    <Navbar count={count} />
    <main><AnimatedRoutes onAdd={addToCart} cart={cart} updateQuantity={updateQuantity} removeItem={removeItem} /></main>
    <Footer />
  </div>;
}
