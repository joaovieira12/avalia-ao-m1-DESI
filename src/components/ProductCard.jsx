import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Card reutilizável que aparece na Home e no Dashboard
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <img
        src={product.image}
        alt={product.title}
        style={styles.img}
        onClick={() => navigate(`/products/${product.id}`)}
      />
      <h3 style={styles.title}>{product.title}</h3>
      <p style={styles.price}>R$ {product.price.toFixed(2)}</p>
      <div style={styles.actions}>
        <button style={styles.btnDetail} onClick={() => navigate(`/products/${product.id}`)}>
          Ver Detalhes
        </button>
        <button style={styles.btnCart} onClick={() => addToCart(product)}>
          + Carrinho
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: { border:"1px solid #ddd", borderRadius:"10px", padding:"16px",
          width:"220px", display:"flex", flexDirection:"column", gap:"8px",
          background:"#fff", boxShadow:"0 2px 8px rgba(0,0,0,0.08)" },
  img: { width:"100%", height:"180px", objectFit:"contain", cursor:"pointer" },
  title: { fontSize:"0.85rem", height:"40px", overflow:"hidden", margin:0 },
  price: { fontWeight:"bold", color:"#e94560", margin:0 },
  actions: { display:"flex", gap:"8px", marginTop:"auto" },
  btnDetail: { flex:1, padding:"6px", background:"#1a1a2e", color:"#fff",
               border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"0.8rem" },
  btnCart: { flex:1, padding:"6px", background:"#e94560", color:"#fff",
             border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"0.8rem" },
};
