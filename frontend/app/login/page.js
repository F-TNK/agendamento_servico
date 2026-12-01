// entrar
// app/login/page.js
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import PainelAcesso from "@/components/PainelAcesso/PainelAcesso";

export default function PaginaLogin() {
  return (
    <>
      <Cabecalho titulo="Entrar" subtitulo="" />
      <main>
        <PainelAcesso cadastroInicial={false} />
      </main>
    </>
  );
}
