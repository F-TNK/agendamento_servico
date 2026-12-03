"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import style from "./page.module.css";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import { getServicosById } from "@/lib/api/servicos";
import { getCategorias } from "@/lib/api/categorias";
import { IMAGENS_SERVICO } from "@/lib/image";

export default function DetalhesServico() {
  const { id } = useParams();
  const [servico, setServico] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const [item, listaCategorias] = await Promise.all([
          getServicosById(id),
          getCategorias(),
        ]);

        setServico(item);
        setCategorias(listaCategorias);
      } catch (e) {
        setErro(e.message);
      }
      setCarregando(false);
    }
    if (id) carregar();
  }, [id]);

  if (carregando) return <Carregando />;

  if (!servico) {
    return (
      <div>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        <p>Serviço não encontrado.</p>
        <Botao>
          <Link href="/">Voltar para a lista</Link>
        </Botao>
      </div>
    );
  }

  const imagem = IMAGENS_SERVICO[servico.nome];
  const preco = Number(servico.preco);
  const duracao = Number(servico.duracaoMin);
  const categoriaId = servico.categoriaId;

  const categoria = categorias.find(
    (c) => String(c.id) === String(categoriaId),
  );

  return (
    <>
      <Cabecalho titulo="Serviços" subtitulo="" />
      <div className={style.voltar}>
        <Botao>
          <Link href="/">Voltar</Link>
        </Botao>
      </div>
      <main>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        <div>
          {imagem && (
            <img src={imagem} alt={servico.nome} className={style.servImg} />
          )}
          <h3 className={style.servName}>{servico.nome}</h3>
          <p>Preço: R$ {preco.toFixed(2).replace(".", ",")}</p>
          <p>Duração: {duracao} min</p>
          <p>Categoria: {categoria ? categoria.nome : "Sem categoria"}</p>
        </div>

        <div>
          <Botao>
            <Link href={`/servicos/${servico.id}/editar`}>Editar Serviço</Link>
          </Botao>
        </div>
      </main>
    </>
  );
}
