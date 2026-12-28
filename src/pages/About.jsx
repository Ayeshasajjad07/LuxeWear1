import { motion } from "framer-motion";
export default function About() {
  return <section className="section container about-page">
    <div><p className="eyebrow">A LITTLE ABOUT US</p><h1>Wear what<br /><em>feels like you.</em></h1>
      <p>LuxeWear is built around a simple idea: a wardrobe should make everyday life feel a little more effortless.</p>
      <p>We choose versatile shapes, comfortable materials and thoughtful details — pieces you can return to season after season.</p>
      <div className="about-signature">LuxeWear <span>— Considered style</span></div>
    </div>
    <motion.img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=85" alt="Minimal fashion editorial" initial={{ opacity: 0, scale: .95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} />
  </section>;
}
