"use client";

import { useState } from "react";
import styles from "./FormCategoria.module.css";

export default function FormCategoria({ aoSalvar }) {
  const [nome, setNome] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const limpo = nome.trim();
    if (!limpo) return;

    try {
      setCarregando(true);
      await aoSalvar({ nome: limpo });
      setNome("");
    } finally {
      setCarregando(false);
    }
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

          <button
            type="submit"
            className={styles.btnSalvar}
            disabled={carregando}
          >
            {carregando ? "Aguarde..." : "Adicionar"}
          </button>
        </div>
      </div>
    </form>
  );
}
