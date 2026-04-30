# 🛒 E-commerce SENAI — Mini-projeto CRUD Completo

Projeto React consumindo a [FakeStoreAPI](https://fakestoreapi.com/docs).

## Tecnologias
- React 18 + React Router v6
- Axios (requisições HTTP)
- React Hook Form + Yup (formulários e validação)
- Context API (estado global de carrinho e autenticação)
- LocalStorage (persistência de carrinho e token JWT)

## Como rodar

```bash
npm install
npm start
```

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com listagem, busca e filtro por categoria |
| `/products/:id` | Detalhes do produto |
| `/cart` | Carrinho com controle de quantidade |
| `/login` | Formulário de login com validação |
| `/dashboard` | CRUD completo de produtos (rota protegida) |

## Login de teste
```
Usuário: mor_2314
Senha: 83r5^_
```

## Estrutura de pastas
```
src/
├── components/   → Navbar, ProductCard
├── context/      → AuthContext, CartContext
├── pages/        → Home, ProductDetail, Cart, Login, Dashboard
├── routes/       → PrivateRoute
└── services/     → api.js (instância Axios)
```
