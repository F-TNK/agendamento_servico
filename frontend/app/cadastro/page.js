// criar conta
// app/cadastro/page.js
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import PainelAcesso from "@/components/PainelAcesso/PainelAcesso";

export default function PaginaCadastro() {
  return (
    <>
      <Cabecalho titulo="Criar conta" subtitulo="" />
      <main>
        <PainelAcesso cadastroInicial={true} />
      </main>
    </>
  );
}
