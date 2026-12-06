"use client";

import { useEffect, useState } from "react";
import { getCategorias } from "@/lib/api/categorias";
import style from "@/components/CardCategorias/CardCategorias.module.css";
import Link from "next/link";
import Botao from "../Botao/Botao";
import { logged } from "@/lib/sessao";

export default function CardCategorias({ categoria, aoEditar }) {
  const [editando, setEditando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [texto, setTexto] = useState(categoria.nome);

  const [logado, setLogado] = useState(false);

  useEffect(() => {
    setLogado(logged());
  }, []);

  const edicao = () => {
    setTexto(categoria.nome);
    setEditando(true);
  };

  const salvar = async () => {
    if (salvando) return;

    const limpo = texto.trim();
    if (limpo === "" || limpo === categoria.nome) {
      setTexto(categoria.nome);
      setEditando(false);
      return;
    }
    try {
      setSalvando(true);
      await aoEditar(categoria.id, limpo);
      setEditando(false);
    } catch {
      setTexto(categoria.nome);
      setEditando(false);
    } finally {
      setSalvando(false);
    }
  };

  const teclaEdicao = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      salvar();
    }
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
          disabled={salvando}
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

      {logado && !editando && (
        <Botao type="button" onClick={edicao} className={style.secundario}>
          Editar
        </Botao>
      )}
    </li>
  );
}
