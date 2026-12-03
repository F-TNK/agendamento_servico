"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { entrar } from "@/lib/sessao";
import { loginUsuario, cadastrarUsuario } from "@/lib/api/auth";
import Mensagem from "@/components/Mensagem/Mensagem";
import styles from "./PainelAcesso.module.css";

export default function PainelAcesso({ cadastroInicial = false }) {
  const router = useRouter();
  const [painelAtivo, setPainelAtivo] = useState(cadastroInicial);
  //login
  const [emailLogin, setEmailLogin] = useState("");
  const [senhaLogin, setSenhaLogin] = useState("");

  // Cadastro
  const [nomeCadastro, setNomeCadastro] = useState("");
  const [emailCadastro, setEmailCadastro] = useState("");
  const [senhaCadastro, setSenhaCadastro] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);

  function trocarPainel(ativo) {
    setPainelAtivo(ativo);
    setErro("");
    setSucesso("");
  }

  async function handleLogin(event) {
    event.preventDefault();
    setErro("");
    setSucesso("");

    const email = emailLogin.trim();
    if (email === "" || senhaLogin === "") {
      setErro("Preencha e-mail e senha.");
      return;
    }

    try {
      setCarregando(true);
      const resposta = await loginUsuario({
        email,
        senha: senhaLogin,
      });

      entrar(resposta.token, resposta.usuario.nome);
      router.replace("/");
    } catch (e) {
      setErro(e.message || "E-mail ou senha inválidos.");
    }
    setCarregando(false);
  }

  async function handleCadastro(event) {
    event.preventDefault();
    setErro("");
    setSucesso("");

    const nome = nomeCadastro.trim();
    const email = emailCadastro.trim();

    if (nome === "" || email === "" || senhaCadastro === "") {
      setErro("Preencha nome, e-mail e senha.");
      return;
    }

    if (senhaCadastro.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    try {
      setCarregando(true);
      await cadastrarUsuario({
        nome,
        email,
        senha: senhaCadastro,
      });

      setNomeCadastro("");
      setEmailCadastro("");
      setSenhaCadastro("");
      setSucesso("Conta criada! Agora faça seu login.");
      setPainelAtivo(false);
    } catch (e) {
      setErro(e.message || "Não foi possível criar a conta.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.container} ${
          painelAtivo ? styles["right-panel-active"] : ""
        }`}
      >
        <div
          className={`${styles["form-container"]} ${styles["sign-up-container"]}`}
        >
          <form onSubmit={handleCadastro} noValidate>
            <h1>Criar conta</h1>
            <span className={styles.subtitulo}>
              Preencha seus dados para começar
            </span>

            {painelAtivo && <Mensagem tipo="erro">{erro}</Mensagem>}

            <input
              id="cadastro-nome"
              type="text"
              placeholder="Nome completo"
              value={nomeCadastro}
              onChange={(e) => setNomeCadastro(e.target.value)}
            />
            <input
              id="cadastro-email"
              type="email"
              placeholder="E-mail"
              value={emailCadastro}
              onChange={(e) => setEmailCadastro(e.target.value)}
            />
            <input
              id="cadastro-senha"
              type="password"
              placeholder="Senha"
              value={senhaCadastro}
              onChange={(e) => setSenhaCadastro(e.target.value)}
            />
            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={carregando}
            >
              {carregando ? "Aguarde..." : "Cadastrar"}
            </button>
          </form>
        </div>

        <div
          className={`${styles["form-container"]} ${styles["sign-in-container"]}`}
        >
          <form onSubmit={handleLogin} noValidate>
            <h1>Entrar</h1>
            <span className={styles.subtitulo}>
              Use seu e-mail e senha cadastrados
            </span>

            {!painelAtivo && <Mensagem tipo="erro">{erro}</Mensagem>}
            {!painelAtivo && <Mensagem tipo="info">{sucesso}</Mensagem>}

            <input
              id="login-email"
              type="email"
              placeholder="E-mail"
              value={emailLogin}
              onChange={(e) => setEmailLogin(e.target.value)}
            />
            <input
              id="login-senha"
              type="password"
              placeholder="Senha"
              value={senhaLogin}
              onChange={(e) => setSenhaLogin(e.target.value)}
            />
            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={carregando}
            >
              {carregando ? "Aguarde..." : "Entrar"}
            </button>
          </form>
        </div>

        <div className={styles["overlay-container"]}>
          <div className={styles.overlay}>
            <div
              className={`${styles["overlay-panel"]} ${styles["overlay-left"]}`}
            >
              <h1>Bem-vindo de volta!</h1>
              <p>Já possui uma conta? Faça login aqui!</p>
              <button
                type="button"
                className={styles.ghost}
                onClick={() => trocarPainel(false)}
              >
                Já tenho conta
              </button>
            </div>

            <div
              className={`${styles["overlay-panel"]} ${styles["overlay-right"]}`}
            >
              <h1>Olá, visitante!</h1>
              <p>Não tem cadastro? Crie sua conta aqui!</p>
              <button
                type="button"
                className={styles.ghost}
                onClick={() => trocarPainel(true)}
              >
                Criar conta
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
