"use client";

import Link from "next/link";
import style from "@/components/CardServico/CardServico.module.css";
import { IMAGENS_SERVICO } from "@/lib/image";

function formatar(minutos) {
  if (minutos < 60) {
    return `${minutos} min`;
  }

  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

export default function CardServico({ servico, categoria }) {
  const imagem = IMAGENS_SERVICO[servico.nome]
    ? IMAGENS_SERVICO[servico.nome]
    : "/image/sh.jpeg";
  const preco = Number(servico.preco);
  const duracao = Number(servico.duracaoMin);

  return (
    <li className={style.servCard}>
      <Link href={`/servicos/${servico.id}`} className={style.link}>
        {imagem && (
          <img src={imagem} alt={servico.nome} className={style.servImg} />
        )}
        <div className={style.servInfo}>
          <h3 className={style.servName}>{servico.nome}</h3>
          <p>Preço: R${preco.toFixed(2).replace(".", ",")}</p>
          <p>Duração: {formatar(duracao)}</p>
          {/* <p>Categoria: {categoria}</p> */}
        </div>
      </Link>
    </li>
  );
}
