import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const schema = yup.object({
  username: yup.string().required("Usuário obrigatório"),
  password: yup.string().min(4, "Mínimo 4 caracteres").required("Senha obrigatória"),
});

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  
  const {
    register,       
    handleSubmit,    
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  
  async function onSubmit({ username, password }) {
    try {
      setError("");
      await login(username, password);
      navigate("/dashboard");
    } catch {
      setError("Usuário ou senha inválidos.");
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.box}>
        <h2 style={styles.h2}>Login</h2>
        <p style={styles.hint}>Use: mor_2314 / 83r5^_ (conta de teste da FakeStoreAPI)</p>

        
        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
          <div>
            <input
              {...register("username")}
              placeholder="Usuário"
              style={styles.input}
            />
            {errors.username && <p style={styles.err}>{errors.username.message}</p>}
          </div>

          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Senha"
              style={styles.input}
            />
            {errors.password && <p style={styles.err}>{errors.password.message}</p>}
          </div>

          {error && <p style={styles.err}>{error}</p>}

          <button type="submit" disabled={isSubmitting} style={styles.btn}>
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display:"flex", justifyContent:"center", alignItems:"center",
             minHeight:"80vh", background:"#f5f5f5" },
  box: { background:"#fff", padding:"40px", borderRadius:"12px",
         boxShadow:"0 4px 20px rgba(0,0,0,0.1)", width:"360px" },
  h2: { margin:"0 0 8px", color:"#1a1a2e" },
  hint: { fontSize:"0.78rem", color:"#888", marginBottom:"20px" },
  form: { display:"flex", flexDirection:"column", gap:"16px" },
  input: { width:"100%", padding:"10px 12px", borderRadius:"8px",
           border:"1px solid #ddd", fontSize:"1rem", boxSizing:"border-box" },
  err: { color:"#e94560", fontSize:"0.82rem", margin:"4px 0 0" },
  btn: { padding:"12px", background:"#e94560", color:"#fff", border:"none",
         borderRadius:"8px", cursor:"pointer", fontSize:"1rem" },
};
