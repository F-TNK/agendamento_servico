// lista e cadastro de categorias
"use client";

import { useEffect, useState } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import ListaCategorias from "@/components/ListaCategorias/ListaCategorias";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import FormCategoria from "@/components/FormCategoria/FormCategoria";
import Botao from "@/components/Botao/Botao";
import { getCategorias, updateCategorias } from "@/lib/api/categorias";
import { logged } from "@/lib/sessao";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  const [logado, setLogado] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const listaCategorias = await getCategorias();
        setCategorias(listaCategorias);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    setLogado(logged());
  }, []);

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
      nome: limpo,
    };

    setCategorias([...categorias, nova]);
    setNome("");
    setErro("");
  };

  const editarCategoria = async (id, novoNome) => {
    try {
      setErro("");
      const atualizada = await updateCategorias(id, { nome: novoNome });

      setCategorias((prev) =>
        prev.map((categoria) =>
          categoria.id === id
            ? (atualizada ?? { ...categoria, nome: novoNome })
            : categoria,
        ),
      );
    } catch (e) {
      setErro(e.message || "Não foi possível editar a categoria.");
      throw e;
    }
  };

  if (carregando) return <Carregando />;

  return (
    <>
      <Cabecalho titulo="Categorias" subtitulo="" />
      <main>
        <ListaCategorias categorias={categorias} aoEditar={editarCategoria} />

        {logado && <FormCategoria aoSalvar={addCategoria} />}
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      </main>
    </>
  );
}
