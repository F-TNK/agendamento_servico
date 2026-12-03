"use client";

import { useState } from "react";
import style from "@/components/CardCategorias/CardCategorias.module.css";
import Link from "next/link";
import Botao from "../Botao/Botao";

export default function CardCategorias({ categoria, aoEditar }) {
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState(categoria.nome);

  const edicao = () => {
    setTexto(categoria.nome);
    setEditando(true);
  };

  const salvar = () => {
    const limpo = texto.trim();
    if (limpo !== "") {
      aoEditar(categoria.id, limpo);
    } else {
      setTexto(categoria.nome);
    }
    setEditando(false);
  };

  const teclaEdicao = (event) => {
    if (event.key === "Enter") salvar();
    if (event.key === "Escape") {
      setTexto(categoria.nome);
      setEditando(false);
    }
  };

  return (
    <li className={style.categoriaCard}>
      {editando ? (
        <input
          className={style.inputEditar}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onBlur={salvar}
          onKeyDown={teclaEdicao}
          autoFocus
          aria-label="Editar categoria"
        />
      ) : (
        <h3 className={style.categoriaName}>
          <Link href={`/?categoria=${categoria.id}`} className={style.link}>
            {categoria.nome}
          </Link>
        </h3>
      )}

      {!editando && (
        <Botao type="button" onClick={edicao} className={style.secundario}>
          Editar
        </Botao>
      )}
    </li>
  );
}
