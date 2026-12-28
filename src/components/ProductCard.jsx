import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product, onAdd }) {
  return (
    <motion.article className="product-card" whileHover={{ y: -7 }} transition={{ duration: 0.25 }}>
      <Link to={`/product/${product.id}`} className="product-photo">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="photo-tag">{product.category}</span>
      </Link>
      <div className="product-copy">
        <div className="product-brand">{product.brand}</div>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="price-line"><strong>${product.price}</strong><del>${product.oldPrice}</del></div>
        <button className="text-button" onClick={() => onAdd(product, "Medium")}>Add to bag <span>↗</span></button>
      </div>
    </motion.article>
  );
}
