import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductDetails({ products, onAdd }) {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [size, setSize] = useState("Medium");
  if (!product) return <section className="section container"><h1>Product not found</h1><Link to="/">Back home</Link></section>;
  return <section className="section container detail-layout">
    <motion.div className="detail-image" initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }}><img src={product.image} alt={product.name} /></motion.div>
    <motion.div className="detail-copy" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }}>
      <p className="eyebrow">{product.category} / {product.brand}</p><h1>{product.name}</h1>
      <div className="price-line detail-price"><strong>${product.price}</strong><del>${product.oldPrice}</del></div>
      <p>{product.description}</p><p><b>Material</b><br />{product.material}</p>
      <b className="size-title">Choose a size</b>
      <div className="size-options">{product.sizes.map(s => <button key={s} className={size === s ? "size active" : "size"} onClick={() => setSize(s)}>{s}</button>)}</div>
      <button className="button button-dark full-button" onClick={() => onAdd(product, size)}>Add to bag — ${product.price}</button>
      <p className="detail-note">Easy everyday style. Thoughtfully selected by LuxeWear.</p>
    </motion.div>
  </section>;
}
