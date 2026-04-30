import { useState, useEffect } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);      
  const [categories, setCategories] = useState([]);  
  const [search, setSearch] = useState("");           
  const [category, setCategory] = useState("");      
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    api.get("/products/categories").then(({ data }) => setCategories(data));
  }, []);

 
  useEffect(() => {
    setLoading(true);
    const url = category ? `/products/category/${category}` : "/products";
    api.get(url)
      .then(({ data }) => setProducts(data))
      .finally(() => setLoading(false));
  }, [category]); 

  
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>Produtos</h1>

     
      <div style={styles.filters}>
        <input
          placeholder="Buscar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.select}>
          <option value="">Todas as categorias</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

     
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div style={styles.grid}>
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding:"24px", maxWidth:"1200px", margin:"0 auto" },
  h1: { color:"#1a1a2e", marginBottom:"16px" },
  filters: { display:"flex", gap:"12px", marginBottom:"24px", flexWrap:"wrap" },
  input: { padding:"8px 12px", borderRadius:"6px", border:"1px solid #ccc",
           flex:1, minWidth:"200px" },
  select: { padding:"8px 12px", borderRadius:"6px", border:"1px solid #ccc" },
  grid: { display:"flex", flexWrap:"wrap", gap:"20px", justifyContent:"center" },
};
