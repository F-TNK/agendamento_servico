// lista e cadastro de categorias
"use client";

import { useEffect, useState } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import ListaCategorias from "@/components/ListaCategorias/ListaCategorias";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import FormCategoria from "@/components/FormCategoria/FormCategoria";
import Botao from "@/components/Botao/Botao";
import {
  getCategorias,
  createCategorias,
  updateCategorias,
} from "@/lib/api/categorias";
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

  const addCategoria = async (dados) => {
    const limpo = dados.nome.trim();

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

    try {
      setErro("");
      const criada = await createCategorias({ nome: limpo });
      setCategorias([...categorias, criada]);
    } catch (e) {
      setErro(e.message || "Não foi possível cadastrar a categoria.");
    }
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
      <Cabecalho titulo="ServiceHub" subtitulo="" />
      <main>
        <ListaCategorias categorias={categorias} aoEditar={editarCategoria} />

        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        {logado && <FormCategoria aoSalvar={addCategoria} />}
      </main>
    </>
  );
}
