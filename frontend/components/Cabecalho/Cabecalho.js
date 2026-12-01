import styles from "./Cabecalho.module.css";

export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <header className={styles.cabecalho}>
      <h1 className={styles.titulo}>{titulo}</h1>
      <p>{subtitulo}</p>
      <nav className={styles.nav}>
        <a href="/">Serviços</a>
        <a href="/categorias">Categorias</a>
        <a href="/login">Entrar</a>
        <a href="/cadastro">Criar conta</a>
      </nav>
    </header>
  );
}
