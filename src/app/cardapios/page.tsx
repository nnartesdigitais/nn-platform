"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* ================= TYPES ================= */

type Categoria = {
  id: string;
  nome: string;
  disponivel: boolean;
};

type Produto = {
  id: number;
  nome: string;
  preco: number;
  categoriaId: string;
  descricao: string;
  imagem: string;
  disponivel: boolean;
};

/* ================= COMPONENT ================= */

export default function CardapiosAdmin() {
  /* ================= STATE ================= */

  const [categorias, setCategorias] = useState<Categoria[]>([
    { id: "1", nome: "Lanches", disponivel: true },
    { id: "2", nome: "Bebidas", disponivel: true },
  ]);

  const [produtos, setProdutos] = useState<Produto[]>([]);

  const [carregado, setCarregado] = useState(false);

  /* FORM */
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  /* EDIT MODE */
  const [editId, setEditId] = useState<number | null>(null);

  /* SORT */
  const [sortPreco, setSortPreco] = useState<"asc" | "desc">("asc");

  const fileRef = useRef<HTMLInputElement>(null);

  /* ================= LOAD ================= */

  useEffect(() => {
    const c = localStorage.getItem("categorias");
    const p = localStorage.getItem("produtos");

    if (c) setCategorias(JSON.parse(c));
    if (p) setProdutos(JSON.parse(p));

    setCarregado(true);
  }, []);

  /* ================= SAVE ================= */

  useEffect(() => {
    if (!carregado) return;

    localStorage.setItem("categorias", JSON.stringify(categorias));
    localStorage.setItem("produtos", JSON.stringify(produtos));
  }, [categorias, produtos, carregado]);

  function genId() {
    return Date.now() + Math.random();
  }

  /* ================= IMAGE ================= */

  function handleImage(file: File) {
    const reader = new FileReader();

    reader.onload = () => {
      setImagem(reader.result as string);
    };

    reader.readAsDataURL(file);
  }

  /* ================= PRODUTOS ================= */

  function salvarProduto() {
    if (!nome || !preco || !categoriaId) return;

    if (editId !== null) {
      setProdutos((prev) =>
        prev.map((p) =>
          p.id === editId
            ? {
                ...p,
                nome,
                preco: Number(preco),
                categoriaId,
                descricao,
                imagem,
              }
            : p
        )
      );

      setEditId(null);
    } else {
      const novo: Produto = {
        id: genId(),
        nome,
        preco: Number(preco),
        categoriaId,
        descricao,
        imagem,
        disponivel: true,
      };

      setProdutos((prev) => [...prev, novo]);
    }

    resetForm();
  }

  function editarProduto(p: Produto) {
    setEditId(p.id);
    setNome(p.nome);
    setPreco(String(p.preco));
    setCategoriaId(p.categoriaId);
    setDescricao(p.descricao);
    setImagem(p.imagem);
  }

  function resetForm() {
    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
    setCategoriaId("");
  }

  function toggleProduto(id: number) {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, disponivel: !p.disponivel } : p
      )
    );
  }

  /* ================= CATEGORIAS ================= */

  function toggleCategoria(id: string) {
    setCategorias((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, disponivel: !c.disponivel } : c
      )
    );
  }

  /* ================= SORT ================= */

  const produtosOrdenados = useMemo(() => {
    return [...produtos].sort((a, b) => {
      return sortPreco === "asc" ? a.preco - b.preco : b.preco - a.preco;
    });
  }, [produtos, sortPreco]);

  /* ================= UI ================= */

  return (
    <div style={{ padding: 20 }}>
      <h1>🍔 Admin SaaS Cardápio</h1>

      {/* SORT */}
      <div>
        Preço:
        <button onClick={() => setSortPreco("asc")}>↑ crescente</button>
        <button onClick={() => setSortPreco("desc")}>↓ decrescente</button>
      </div>

      {/* FORM */}
      <h2>{editId ? "✏️ Editando Produto" : "➕ Novo Produto"}</h2>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <select
        value={categoriaId}
        onChange={(e) => setCategoriaId(e.target.value)}
      >
        <option value="">Categoria</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>

      {/* DESCRIPTION multiline */}
      <textarea
        placeholder="Descrição (ENTER para quebrar linha)"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        style={{ width: "100%", height: 80 }}
      />

      {/* IMAGE UPLOAD */}
      <input
        type="file"
        ref={fileRef}
        onChange={(e) =>
          e.target.files && handleImage(e.target.files[0])
        }
      />

      {imagem && (
        <img
          src={imagem}
          style={{ width: 80, height: 80, objectFit: "cover" }}
        />
      )}

      <button onClick={salvarProduto}>
        {editId ? "Salvar edição" : "Adicionar"}
      </button>

      {/* CATEGORIAS */}
      <h2>📁 Categorias</h2>

      {categorias.map((c) => (
        <div
          key={c.id}
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span>
            {c.nome} {c.disponivel ? "🟢" : "🔴"}
          </span>

          <button onClick={() => toggleCategoria(c.id)}>
            {c.disponivel ? "Desativar" : "Ativar"}
          </button>
        </div>
      ))}

      {/* PRODUTOS */}
      <h2>🍔 Produtos</h2>

      {produtosOrdenados.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            padding: 10,
            marginTop: 10,
            display: "flex",
            justifyContent: "space-between",
            opacity: p.disponivel ? 1 : 0.4,
          }}
        >
          <div>
            {p.imagem && (
              <img
                src={p.imagem}
                style={{ width: 50, height: 50 }}
              />
            )}

            <strong>{p.nome}</strong> - R$ {p.preco}
            <p style={{ whiteSpace: "pre-wrap" }}>{p.descricao}</p>
          </div>

          {/* AÇÕES DIREITA */}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => editarProduto(p)}>Editar</button>

            <button onClick={() => toggleProduto(p.id)}>
              {p.disponivel ? "Indisponível" : "Disponível"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}