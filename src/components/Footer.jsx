import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">LuxeWear.</div>
          <p>Thoughtful pieces. Everyday confidence.</p>
        </div>
        <div className="footer-links">
          <Link to="/women">Women</Link><Link to="/men">Men</Link>
          <Link to="/kids">Kids</Link><Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">© 2026 LuxeWear. All rights reserved.</div>
    </footer>
  );
}
