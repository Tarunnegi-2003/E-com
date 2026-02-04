import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>NEGI WEARS</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart <span className="cart-badge">{cartCount}</span>
        </Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
