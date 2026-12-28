import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar({ count }) {
  return (
    <motion.header className="site-header" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
      <div className="nav-wrap">
        <Link to="/" className="logo" aria-label="LuxeWear home">
          <span className="logo-mark">L</span>
          <span>Luxe<span>Wear</span><small>CONSIDERED STYLE</small></span>
        </Link>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/women">Women</NavLink>
          <NavLink to="/men">Men</NavLink>
          <NavLink to="/kids">Kids</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink className="bag-link" to="/cart">Bag <b>{count}</b></NavLink>
        </nav>
      </div>
    </motion.header>
  );
}
