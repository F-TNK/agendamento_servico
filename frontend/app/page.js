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

export default function Home() {
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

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

  const filtrados = categoriaId
    ? servicos.filter(
        (s) => String(s.categoriaId ?? s.categoria_id) === String(categoriaId)
      )
    : servicos;

  return (
    <>
      <Cabecalho titulo="Serviços" subtitulo="" />
      <main>
        <Filtro
          categorias={categorias}
          selecionada={categoriaId}
          selecionar={setCategoriaId}
        />

        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        {carregando ? (
          <p>Carregando Serviços...</p>
        ) : (
          <div>
            <ListaServicos servicos={filtrados} categorias={categorias} />
          </div>
        )}

        <div>
          <Botao>
            <a className={styles.Botao} href="/servicos/novo">
              Novo Serviço
            </a>
          </Botao>
        </div>
      </main>
    </>
  );
}
