"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSessao, sair, logged } from "@/lib/sessao";
import Botao from "@/components/Botao/Botao";
import styles from "./Cabecalho.module.css";

export default function Cabecalho({ titulo, subtitulo }) {
  const router = useRouter();
  const { carregando, usuario } = useSessao();

  const autenticado = !carregando && Boolean(usuario) && logged();

  function logout() {
    sair();
    router.push("/login");
  }

  return (
    <header className={styles.cabecalho}>
      <span className={styles.marca}>
        <img src="/image/sh.jpeg" alt="Logo SH" className={styles.logo} />
      </span>

      <h1 className={styles.titulo}>{titulo}</h1>
      {subtitulo && <p>{subtitulo}</p>}

      <nav className={styles.nav}>
        <div className={styles.espacador} aria-hidden="true" />

        <div className={styles.links}>
          <Link href="/">Serviços</Link>
          <Link href="/categorias">Categorias</Link>
        </div>

        <div className={styles.acaoAuth}>
          {autenticado ? (
            <Botao type="button" onClick={logout}>
              Sair
            </Botao>
          ) : (
            <Botao type="button" onClick={() => router.push("/login")}>
              Entrar
            </Botao>
          )}
        </div>
      </nav>
    </header>
  );
}
