import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../services/api";


const schema = yup.object({
  title: yup.string().required("Título obrigatório"),
  price: yup.number().positive("Preço deve ser positivo").required("Preço obrigatório"),
  description: yup.string().required("Descrição obrigatória"),
  category: yup.string().required("Categoria obrigatória"),
  image: yup.string().url("URL inválida").required("URL da imagem obrigatória"),
});

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); 
  const [toast, setToast] = useState("");       
  const formRef = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

 
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    const { data } = await api.get("/products");
    setProducts(data);
    setLoading(false);
  }


  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  async function onSubmit(values) {
    try {
      if (editing) {
     
        const { data } = await api.put(`/products/${editing.id}`, values);
        setProducts((prev) => prev.map((p) => (p.id === editing.id ? data : p)));
        showToast(" Produto atualizado com sucesso!");
      } else {
       
        const { data } = await api.post("/products", values);
        setProducts((prev) => [data, ...prev]);
        showToast(" Produto criado com sucesso!");
      }
      cancelEdit();
    } catch {
      showToast(" Erro ao salvar produto.");
    }
  }

  function startEdit(product) {
    setEditing(product);
    reset(product);
 
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function cancelEdit() {
    setEditing(null);
    reset({ title:"", price:"", description:"", category:"", image:"" });
  }

  async function deleteProduct(id) {
    if (!window.confirm("Excluir este produto?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast(" Produto removido.");
    } catch {
      showToast(" Erro ao remover produto.");
    }
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>Dashboard — CRUD de Produtos</h1>

     
      {toast && <div style={styles.toast}>{toast}</div>}

    
      <div ref={formRef} style={styles.formBox}>
        <h2 style={styles.h2}>{editing ? "Editar Produto" : "Novo Produto"}</h2>

        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
          <Field label="Título" error={errors.title}>
            <input {...register("title")} style={styles.input} placeholder="Nome do produto" />
          </Field>
          <Field label="Preço" error={errors.price}>
            <input {...register("price")} type="number" step="0.01" style={styles.input} placeholder="0.00" />
          </Field>
          <Field label="Categoria" error={errors.category}>
            <input {...register("category")} style={styles.input} placeholder="Ex: electronics" />
          </Field>
          <Field label="URL da Imagem" error={errors.image}>
            <input {...register("image")} style={styles.input} placeholder="https://..." />
          </Field>
          <Field label="Descrição" error={errors.description}>
            <textarea {...register("description")} rows={3} style={styles.textarea} />
          </Field>

          <div style={styles.formActions}>
            <button type="submit" disabled={isSubmitting} style={styles.btnSave}>
              {isSubmitting ? "Salvando..." : editing ? "Atualizar" : "Criar Produto"}
            </button>
            {editing && (
              <button type="button" onClick={cancelEdit} style={styles.btnCancel}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Imagem</th>
              <th style={styles.th}>Título</th>
              <th style={styles.th}>Preço</th>
              <th style={styles.th}>Categoria</th>
              <th style={styles.th}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td style={styles.td}>
                  <img src={p.image} alt={p.title} style={styles.thumb} />
                </td>
                <td style={styles.td}>{p.title}</td>
                <td style={styles.td}>R$ {Number(p.price).toFixed(2)}</td>
                <td style={styles.td}>{p.category}</td>
                <td style={styles.td}>
                  <button style={styles.btnEdit} onClick={() => startEdit(p)}>✏️ Editar</button>
                  <button style={styles.btnDel}  onClick={() => deleteProduct(p.id)}>🗑 Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"4px" }}>
      <label style={{ fontWeight:"bold", fontSize:"0.9rem" }}>{label}</label>
      {children}
      {error && <p style={{ color:"#e94560", margin:0, fontSize:"0.82rem" }}>{error.message}</p>}
    </div>
  );
}

const styles = {
  page: { padding:"24px", maxWidth:"1100px", margin:"0 auto" },
  h1: { color:"#1a1a2e", marginBottom:"20px" },
  h2: { color:"#1a1a2e", marginBottom:"16px" },
  toast: { background:"#1a1a2e", color:"#fff", padding:"12px 20px", borderRadius:"8px",
           marginBottom:"16px", fontWeight:"bold" },
  formBox: { background:"#fff", padding:"24px", borderRadius:"12px",
             boxShadow:"0 2px 10px rgba(0,0,0,0.08)", marginBottom:"32px" },
  form: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" },
  input: { padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"0.95rem" },
  textarea: { padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd",
              fontSize:"0.95rem", resize:"vertical", gridColumn:"1 / -1" },
  formActions: { gridColumn:"1 / -1", display:"flex", gap:"12px" },
  btnSave: { padding:"10px 24px", background:"#e94560", color:"#fff",
             border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
  btnCancel: { padding:"10px 24px", background:"#888", color:"#fff",
               border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
  table: { width:"100%", borderCollapse:"collapse", background:"#fff",
           borderRadius:"10px", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.08)" },
  th: { background:"#1a1a2e", color:"#fff", padding:"12px 16px", textAlign:"left" },
  td: { padding:"10px 16px", borderBottom:"1px solid #f0f0f0", verticalAlign:"middle" },
  thumb: { width:"50px", height:"50px", objectFit:"contain" },
  btnEdit: { background:"#1a1a2e", color:"#fff", border:"none", borderRadius:"6px",
             padding:"6px 12px", cursor:"pointer", marginRight:"8px", fontSize:"0.82rem" },
  btnDel: { background:"#e94560", color:"#fff", border:"none", borderRadius:"6px",
            padding:"6px 12px", cursor:"pointer", fontSize:"0.82rem" },
};
