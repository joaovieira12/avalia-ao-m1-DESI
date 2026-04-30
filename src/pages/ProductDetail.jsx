import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { addToCart, removeFromCart, cart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ padding: 24 }}>Carregando...</p>;
  if (!product) return <p style={{ padding: 24 }}>Produto não encontrado.</p>;

  const inCart = cart.some((p) => p.id === product.id);

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.back}>← Voltar para loja</button>

      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.img} />

        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.title}>{product.title}</h1>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.price}>R$ {product.price.toFixed(2)}</p>

          {inCart ? (
            <button style={styles.btnRemove} onClick={() => removeFromCart(product.id)}>
              ✓ Remover do carrinho
            </button>
          ) : (
            <button style={styles.btnAdd} onClick={() => addToCart(product)}>
              + Adicionar ao carrinho
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding:"24px", maxWidth:"900px", margin:"0 auto" },
  back: { background:"none", border:"none", color:"#6200ff", cursor:"pointer",
          fontSize:"1rem", marginBottom:"20px" },
  card: { display:"flex", gap:"32px", flexWrap:"wrap", background:"#fff",
          borderRadius:"12px", padding:"32px", boxShadow:"0 2px 12px rgb(153, 0, 255)" },
  img: { width:"280px", objectFit:"contain", maxHeight:"320px" },
  info: { flex:1, display:"flex", flexDirection:"column", gap:"12px" },
  category: { background:"#f0f0f0", borderRadius:"20px", padding:"4px 12px",
               fontSize:"0.8rem", width:"fit-content", textTransform:"capitalize" },
  title: { fontSize:"1.4rem", color:"#000000", margin:0 },
  desc: { color:"#555", lineHeight:1.6 },
  price: { fontSize:"1.8rem", fontWeight:"bold", color:"#239700" },
  btnAdd: { padding:"12px 24px", background:"#982efc", color:"#fff",
            border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
  btnRemove: { padding:"12px 24px", background:"#ff0000", color:"#fff",
               border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
};
