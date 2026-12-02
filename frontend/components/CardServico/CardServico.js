"use client";

import Link from "next/link";
import style from "@/components/CardServico/CardServico.module.css";
import { IMAGENS_SERVICO } from "@/lib/image";

export default function CardServico({ servico, categoria }) {
  const imagem = IMAGENS_SERVICO[servico.nome];

  return (
    <li className={style.servCard}>
      <Link href={`./servicos/${servico.id}`} className={style.link}>
        {imagem && (
          <img src={imagem} alt={servico.nome} className={style.servImg} />
        )}
        <div className={style.servInfo}>
          <h3 className={style.servName}>{servico.nome}</h3>
          <p>Preço: R${servico.preco.toFixed(2).replace(".", ",")}</p>
          <p>Duração: {servico.duracaoMin} min</p>
          {/* <p>Categoria: {categoria}</p> */}
        </div>
      </Link>
    </li>
  );
}
