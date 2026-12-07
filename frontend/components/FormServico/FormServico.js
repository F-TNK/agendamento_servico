"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "@/components/FormServico/FormServico.module.css";
import Mensagem from "@/components/Mensagem/Mensagem";
import Botao from "@/components/Botao/Botao";

export default function FormServico({
  servicoInicial = null,
  categorias = [],
  aoSalvar,
  hrefCancelar = "/",
  aoExcluir = null,
}) {
  // if ternario para conferir dados existentes ou voltar vazio
  const [nome, setNome] = useState(servicoInicial ? servicoInicial.nome : "");
  const [duracaoMin, setDuracaoMin] = useState(
    servicoInicial ? String(servicoInicial.duracaoMin) : "",
  );
  const [preco, setPreco] = useState(
    servicoInicial ? String(servicoInicial.preco) : "",
  );
  const [categoriaId, setCategoriaId] = useState(
    servicoInicial ? String(servicoInicial.categoriaId) : "",
  );
  const [erro, setErro] = useState("");

  const [carregando, setCarregando] = useState(false);

  const enviar = async (event) => {
    event.preventDefault();
    const duracaoNum = Number(duracaoMin);
    const precoNum = Number(preco);

    if (nome.trim() === "") {
      setErro("Digite o nome do serviço.");
      return;
    }
    if (
      duracaoMin === "" ||
      duracaoNum < 15 ||
      duracaoNum > 480 ||
      duracaoNum % 15 !== 0
    ) {
      setErro("A duração deve ser múltipla de 15, entre 15 e 480 minutos.");
      return;
    }
    if (preco === "" || precoNum <= 0) {
      setErro("O preço deve ser maior que zero.");
      return;
    }
    if (categoriaId === "") {
      setErro("Selecione a categoria do serviço.");
      return;
    }

    setErro("");
    try {
      setCarregando(true);
      await aoSalvar({
        nome: nome.trim(),
        duracaoMin: duracaoNum,
        preco: precoNum,
        categoriaId: Number(categoriaId),
      });
    } finally {
      setCarregando(false);
    }
  };

  const excluir = async () => {
    if (!aoExcluir) return;
    try {
      setCarregando(true);
      await aoExcluir();
    } finally {
      setCarregando(false);
    }
  };

  return (
    <form className={styles.formulario} onSubmit={enviar} noValidate>
      <h2 className={styles.titulo}>
        {servicoInicial ? "Editar Serviço" : "Novo Serviço"}
      </h2>

      <div className={styles.campo}>
        <label className={styles.label} htmlFor="nome">
          Nome
        </label>
        <input
          id="nome"
          className={styles.input}
          placeholder="Ex.: Corte Masculino, Hidratação..."
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>

      <div className={styles.linhaDupla}>
        <div className={styles.campo}>
          <label className={styles.label} htmlFor="duracao">
            Duração (em minutos)
          </label>
          <input
            id="duracao"
            className={styles.input}
            type="number"
            step="15"
            placeholder="Ex.: 30"
            value={duracaoMin}
            onChange={(e) => setDuracaoMin(e.target.value)}
          />
        </div>

        <div className={styles.campo}>
          <label className={styles.label} htmlFor="preco">
            Preço (R$)
          </label>
          <input
            id="preco"
            className={styles.input}
            type="number"
            step="0.01"
            placeholder="Ex.: 45.00"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.campo}>
        <label className={styles.label} htmlFor="categoria">
          Categoria
        </label>
        <select
          id="categoria"
          className={styles.select}
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
        >
          <option value="">Selecione...</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </select>
      </div>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

      <div className={styles.rodape}>
        {aoExcluir && (
          <Botao
            type="button"
            variante="perigo"
            onClick={excluir}
            disabled={carregando}
          >
            {carregando ? "Aguarde..." : "Excluir"}
          </Botao>
        )}

        <div className={styles.acoesDireita}>
          <Botao type="button" variante="secundario" disabled={carregando}>
            <Link href={hrefCancelar}>Cancelar</Link>
          </Botao>

          <button
            type="submit"
            className={styles.btnSalvar}
            disabled={carregando}
          >
            {carregando
              ? "Aguarde..."
              : servicoInicial
                ? "Salvar"
                : "Adicionar"}
          </button>
        </div>
      </div>
    </form>
  );
}
