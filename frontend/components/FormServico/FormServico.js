"use client";

import { useState } from "react";
import styles from "@/components/FormServico/FormServico.module.css";
import Mensagem from "@/components/Mensagem/Mensagem";

export default function FormServico({
  servicoInicial = null,
  categorias = [],
  aoSalvar,
}) {
  // useState com if ternário para verificar se servico existe e definir valor ou vazio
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

  const enviar = (event) => {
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
    aoSalvar({
      nome: nome.trim(),
      duracaoMin: duracaoNum,
      preco: precoNum,
      categoriaId: Number(categoriaId),
    });
  };

  return (
    <form className={styles.formulario} onSubmit={enviar} noValidate>
      <label htmlFor="nome">Nome</label>
      <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      <label htmlFor="duracao">Duração (em minutos)</label>
      <input
        id="duracao"
        type="number"
        step="15"
        value={duracaoMin}
        onChange={(e) => setDuracaoMin(e.target.value)}
      />
      <label htmlFor="preco">Preço (R$)</label>
      <input
        id="preco"
        type="number"
        step="0.01"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <label htmlFor="categoria">Categoria</label>
      <select
        id="categoria"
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
      <Mensagem tipo="erro">{erro}</Mensagem>

      {/* Botão de submit com texto condicional baseado na existência de servicoInicial */}
      <button type="submit">{servicoInicial ? "Salvar" : "Adicionar"}</button>
    </form>
  );
}
