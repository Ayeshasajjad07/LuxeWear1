import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";

export default function Home({ products, onAdd }) {
  return <>
    <Hero />
    <section className="intro-band">
      <p>GOOD STYLE ISN'T LOUD.</p>
      <h2>It simply feels <em>right.</em></h2>
      <span>Carefully chosen pieces for everyday living.</span>
    </section>
    <section className="section container">
      <div className="section-head">
        <div><p className="eyebrow">A FEW FAVOURITES</p><h2>Meet your new <em>go-tos.</em></h2></div>
        <Link className="under-link" to="/women">Shop all collections ↗</Link>
      </div>
      <div className="product-grid">
        {products.slice(0, 3).map((p, i) => <motion.div key={p.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><ProductCard product={p} onAdd={onAdd} /></motion.div>)}
      </div>
    </section>
    <section className="category-band container">
      <Link to="/women"><span>01 / WOMEN</span><b>Everyday elegance</b><i>Explore ↗</i></Link>
      <Link to="/men"><span>02 / MEN</span><b>Quiet confidence</b><i>Explore ↗</i></Link>
      <Link to="/kids"><span>03 / KIDS</span><b>Little adventures</b><i>Explore ↗</i></Link>
    </section>
  </>;
}
