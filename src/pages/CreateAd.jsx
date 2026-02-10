import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateAd() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    brand: "",
    model: "",
    category: "",
    year: "",
    km: "",
    price: "",
    imagem: "",
    nome: "",
    telefone: "",
    email: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.brand || !form.model || !form.price) {
      alert("Preencha os campos obrigatórios");
      return;
    }

    const anuncio = {
      brand: form.brand,
      model: form.model,
      category: form.category,
      year: Number(form.year),
      km: Number(form.km),
      price: Number(form.price),
      imagem: form.imagem,
      contato: {
        nome: form.nome,
        telefone: form.telefone,
        email: form.email
      }
    };

    await fetch("http://localhost:3000/anuncios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(anuncio)
    });

    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Novo anúncio</h2>

      <input name="brand" placeholder="Marca" onChange={handleChange} required />
      <input name="model" placeholder="Modelo" onChange={handleChange} required />
      <input name="category" placeholder="Categoria" onChange={handleChange} required />

      <input name="year" type="number" placeholder="Ano" onChange={handleChange} required />
      <input name="km" type="number" placeholder="Quilometragem" onChange={handleChange} required />
      <input name="price" type="number" placeholder="Preço" onChange={handleChange} required />

      <input name="imagem" placeholder="URL da imagem" onChange={handleChange} required />

      <h3>Contato</h3>

      <input name="nome" placeholder="Nome" onChange={handleChange} required />
      <input name="telefone" placeholder="Telefone" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />

      <button>Cadastrar</button>
    </form>
  );
}