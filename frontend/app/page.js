// lista de serviços com o filtro
"use client";

import styles from "./page.module.css";
import { useEffect, useState } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import ListaServicos from "@/components/ListaServicos/ListaServicos";
import Filtro from "@/components/Filtro/Filtro";
import { getServicos } from "@/lib/api/servicos";
import { getCategorias } from "@/lib/api/categorias";
import { CATEGORIAS, SERVICOS } from "@/dados/exemplo";
import Botao from "@/components/Botao/Botao";

export default function Home() {
  const [servicos, setServicos] = useState([])
  const [categorias, setCategoria] = useState([])
  const [categoriaId, setCategoriaId] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("")

  useEffect(() => {
    async function dados() {
      try {
        setCarregando(true)
        setErro("")

        const [servicos, categorias] = await Promise.all([getServicos(), getCategorias(),])
      } catch (e) {
        setErro(e.message || "Não foi possivel carregar os dados")
      }
      setCarregando(false)
    }
    dados()
  })

  const filtrados = categoriaId
    ? SERVICOS.filter((s) => String(s.categoriaId) === String(categoriaId))
    : SERVICOS;

  return (
    <>
      <Cabecalho titulo="Serviços" subtitulo="" />
      <main>
        <Filtro
          categorias={CATEGORIAS}
          selecionada={categoriaId}
          selecionar={setCategoriaId}
        />

        <div>
          <ListaServicos servicos={filtrados} categorias={CATEGORIAS} />
        </div>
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
