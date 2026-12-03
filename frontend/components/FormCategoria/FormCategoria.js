"use client";

import { useState } from "react";
import styles from "./FormCategoria.module.css";

export default function FormCategoria({ aoSalvar }) {
  const [nome, setNome] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const limpo = nome.trim();
    if (!limpo) return;

    aoSalvar({ nome: limpo });
    setNome("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.titulo}>Nova Categoria</h2>

      <div className={styles.campo}>
        <label className={styles.label} htmlFor="nome-categoria">
          Nome da categoria
        </label>

        <div className={styles.linhaInput}>
          <input
            id="nome-categoria"
            className={styles.input}
            type="text"
            placeholder="Ex.: Lazer, Saúde..."
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <button type="submit" className={styles.btnSalvar}>
            Adicionar
          </button>
        </div>
      </div>
    </form>
  );
}
