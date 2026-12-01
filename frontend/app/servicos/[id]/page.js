"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import style from "./page.module.css";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Botao from "@/components/Botao/Botao";
import { SERVICOS, CATEGORIAS } from "@/dados/exemplo";

export default function DetalhesServico() {
  const { id } = useParams();
  const servico = SERVICOS.find((s) => String(s.id) === String(id));

  if (!servico) {
    return (
      <div>
        <p>Serviço não encontrado.</p>
        <Botao>
          <Link href="/">Voltar para a lista</Link>
        </Botao>
      </div>
    );
  }

  const categoria = CATEGORIAS.find((c) => c.id === servico.categoriaId);

  return (
    <>
      <Cabecalho titulo="Serviços" subtitulo="" />
      <div className={style.voltar}>
        <Botao>
          <Link href="/">Voltar</Link>
        </Botao>
      </div>
      <main>
        <div>
          <h3 className={style.servName}>{servico.nome}</h3>
          <p>Preço: R$ {servico.preco.toFixed(2).replace(".", ",")}</p>
          <p>Duração: {servico.duracaoMin} min</p>
          <p>Categoria: {categoria ? categoria.nome : "Sem categoria"}</p>
          {servico.descricao && <p>Descrição: {servico.descricao}</p>}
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
