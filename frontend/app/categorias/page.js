// lista e cadastro de categorias
"use client";

import { useState } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import ListaCategorias from "@/components/ListaCategorias/ListaCategorias";
import Mensagem from "@/components/Mensagem/Mensagem";
import { CATEGORIAS } from "@/dados/exemplo";

export default function Categorias() {
  const [categorias, setCategorias] = useState(CATEGORIAS);
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  const addCategoria = (event) => {
    event.preventDefault();
    const limpo = nome.trim();

    if (limpo === "") {
      setErro("Digite o nome da categoria.");
      return;
    }

    const jaExiste = categorias.find(
      (c) => c.nome.toLowerCase() === limpo.toLowerCase(),
    );
    if (jaExiste) {
      setErro("Essa categoria já existe.");
      return;
    }

    const nova = {
      id: categorias.length + 1,
      nome: limpo,
    };

    setCategorias([...categorias, nova]);
    setNome("");
    setErro("");
  };

  const editarCategoria = (id, novoNome) => {
    setCategorias(
      categorias.map((categoria) =>
        categoria.id === id ? { ...categoria, nome: novoNome } : categoria,
      ),
    );
  };

  return (
    <>
      <Cabecalho titulo="Categorias" subtitulo="" />
      <main>
        <ListaCategorias categorias={categorias} aoEditar={editarCategoria} />

        <form onSubmit={addCategoria}>
          <label htmlFor="nomeCategoria">Nova categoria</label>
          <input
            id="nomeCategoria"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Lazer"
          />
          <button type="submit">Adicionar</button>
          <Mensagem tipo="erro">{erro}</Mensagem>
        </form>
      </main>
    </>
  );
}
