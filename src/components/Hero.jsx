import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-orb" />
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>THE NEW SEASON EDIT</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>
          Less, but<br /><em>better.</em>
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
          Thoughtful essentials for a wardrobe that feels entirely your own.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>
          <Link className="button button-dark" to="/women">Explore the edit <span>↗</span></Link>
        </motion.div>
        <div className="hero-note">01 — 03 &nbsp; / &nbsp; A MORE CONSIDERED WARDROBE</div>
      </div>
      <motion.div className="hero-image-frame" initial={{ opacity: 0, scale: .94, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9 }}>
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=90" alt="Modern fashion collection" />
        <div className="image-caption"><span>THE EVERYDAY EDIT</span><b>Made to move with you.</b></div>
      </motion.div>
      <div className="hero-side-label">LUXEWEAR / EST. 2026</div>
    </section>
  );
}
