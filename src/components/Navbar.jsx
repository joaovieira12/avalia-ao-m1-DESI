import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

 
  const totalItems = cart.reduce((sum, p) => sum + p.qty, 0);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>🛒 FakeStore</Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/cart" style={styles.link}>
          Carrinho {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
        </Link>

        {isAuthenticated ? (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={handleLogout} style={styles.btn}>Sair</button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display:"flex", justifyContent:"space-between", alignItems:"center",
         padding:"12px 24px", background:"#1a1a2e", color:"#fff" },
  logo: { color:"#e94560", fontWeight:"bold", fontSize:"1.3rem", textDecoration:"none" },
  links: { display:"flex", gap:"16px", alignItems:"center" },
  link: { color:"#fff", textDecoration:"none", fontSize:"0.95rem" },
  badge: { background:"#e94560", borderRadius:"50%", padding:"2px 7px",
           fontSize:"0.75rem", marginLeft:"4px" },
  btn: { background:"#e94560", color:"#fff", border:"none", borderRadius:"6px",
         padding:"6px 14px", cursor:"pointer" },
};
