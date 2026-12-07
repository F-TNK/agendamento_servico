// lista de serviços com o filtro
"use client";

import styles from "./page.module.css";
import { useEffect, useState } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import ListaServicos from "@/components/ListaServicos/ListaServicos";
import Filtro from "@/components/Filtro/Filtro";
import { getServicos } from "@/lib/api/servicos";
import { getCategorias } from "@/lib/api/categorias";
// import { CATEGORIAS, SERVICOS } from "@/dados/exemplo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import { logged } from "@/lib/sessao";

export default function Home() {
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [logado, setLogado] = useState(false);

  useEffect(() => {
    async function dados() {
      try {
        setCarregando(true);
        setErro("");

        const [listaservicos, listacategorias] = await Promise.all([
          getServicos(),
          getCategorias(),
        ]);

        setServicos(listaservicos);
        setCategorias(listacategorias);
      } catch (e) {
        setErro(e.message || "Não foi possivel carregar os dados");
      } finally {
        setCarregando(false);
      }
    }
    dados();
  }, []);

  // captura de categoriaId da categoria clicada
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoriaUrl = params.get("categoria");
    if (categoriaUrl) {
      setCategoriaId(categoriaUrl);
    }
  }, []);

  useEffect(() => {
    setLogado(logged());
  }, []);

  const filtrados = categoriaId
    ? servicos.filter(
        (s) => String(s.categoriaId ?? s.categoria_id) === String(categoriaId),
      )
    : servicos;

  if (carregando) return <Carregando />;

  return (
    <>
      <Cabecalho titulo="ServiceHub" subtitulo="" />
      <main>
        <div className={styles.top}>
          <Filtro
            categorias={categorias}
            selecionada={categoriaId}
            selecionar={setCategoriaId}
          />
          {logado && (
            <Botao className={styles.secundario}>
              <a className={styles.Botao} href="/servicos/novo">
                Novo Serviço
              </a>
            </Botao>
          )}
        </div>

        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        <div>
          <ListaServicos servicos={filtrados} categorias={categorias} />
        </div>
      </main>
    </>
  );
}
