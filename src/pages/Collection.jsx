import ProductCard from "../components/ProductCard";
export default function Collection({ title, eyebrow, description, products, onAdd }) {
  return <section className="section container collection-page">
    <div className="collection-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}<em>.</em></h1><p>{description}</p></div>
    <div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}</div>
  </section>;
}
