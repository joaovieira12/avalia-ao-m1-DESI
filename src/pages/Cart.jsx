import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();

  function handleCheckout() {
    alert("Compra finalizada com sucesso! Obrigado pela preferência.");
    clearCart();
  }

  if (cart.length === 0) {
    return <p style={{ padding: 24 }}>Seu carrinho está vazio.</p>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>Carrinho</h1>

      {cart.map((item) => (
        <div key={item.id} style={styles.row}>
          <img src={item.image} alt={item.title} style={styles.img} />

          <div style={styles.info}>
            <p style={styles.title}>{item.title}</p>
            <p style={styles.price}>R$ {item.price.toFixed(2)} × {item.qty}</p>
          </div>

          {/* Controles de quantidade */}
          <div style={styles.controls}>
            <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
            <span style={styles.qty}>{item.qty}</span>
            <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
          </div>

          <p style={styles.subtotal}>R$ {(item.price * item.qty).toFixed(2)}</p>

          <button style={styles.remove} onClick={() => removeFromCart(item.id)}>🗑</button>
        </div>
      ))}

      {/* Rodapé com total */}
      <div style={styles.footer}>
        <h2>Total: R$ {total.toFixed(2)}</h2>
        <button style={styles.btnCheckout} onClick={handleCheckout}>
          Finalizar Compra
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: { padding:"24px", maxWidth:"900px", margin:"0 auto" },
  h1: { color:"#1a1a2e", marginBottom:"24px" },
  row: { display:"flex", alignItems:"center", gap:"16px", background:"#fff",
         borderRadius:"10px", padding:"16px", marginBottom:"12px",
         boxShadow:"0 1px 6px rgba(0,0,0,0.08)" },
  img: { width:"60px", height:"60px", objectFit:"contain" },
  info: { flex:1 },
  title: { margin:0, fontSize:"0.9rem" },
  price: { margin:0, color:"#555", fontSize:"0.85rem" },
  controls: { display:"flex", alignItems:"center", gap:"8px" },
  qtyBtn: { width:"28px", height:"28px", background:"#1a1a2e", color:"#fff",
            border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"1rem" },
  qty: { minWidth:"20px", textAlign:"center", fontWeight:"bold" },
  subtotal: { fontWeight:"bold", color:"#e94560", minWidth:"80px", textAlign:"right" },
  remove: { background:"none", border:"none", cursor:"pointer", fontSize:"1.2rem" },
  footer: { display:"flex", justifyContent:"space-between", alignItems:"center",
            marginTop:"24px", padding:"16px", background:"#f9f9f9", borderRadius:"10px" },
  btnCheckout: { padding:"12px 28px", background:"#e94560", color:"#fff",
                 border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
};
