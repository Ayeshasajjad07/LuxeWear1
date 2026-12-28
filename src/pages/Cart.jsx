import { Link } from "react-router-dom";
export default function Cart({ cart, updateQuantity, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <section className="section container cart-page">
    <p className="eyebrow">YOUR SELECTION</p><h1>Your bag<em>.</em></h1>
    {!cart.length ? <div className="empty-cart"><p>Your bag is waiting for something lovely.</p><Link className="button button-dark" to="/women">Explore the collection</Link></div> :
      <><div className="cart-list">{cart.map(item => <div className="cart-row" key={`${item.id}-${item.size}`}>
        <img src={item.image} alt={item.name} /><div className="cart-info"><b>{item.name}</b><span>{item.category} · Size {item.size}</span><strong>${item.price}</strong>
          <div className="quantity"><button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button><button className="remove" onClick={() => removeItem(item.id, item.size)}>Remove</button></div>
        </div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>${total.toFixed(2)}</b></div><p className="cart-small">Shipping and taxes are calculated at checkout.</p></>}
  </section>;
}
