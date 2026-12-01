// formulário de cadastro
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import FormServico from "@/components/FormServico/FormServico";
import Botao from "@/components/Botao/Botao";
import { CATEGORIAS } from "@/dados/exemplo";

export default function NovoServico() {
  const router = useRouter();

  const salvarServico = (dados) => {
    console.log("Dados salvos:", dados);
    router.push("/");
  };

  return (
    <>
      <Cabecalho titulo="Novo Serviço" subtitulo="" />
      <main>
        <FormServico categorias={CATEGORIAS} aoSalvar={salvarServico} />
        <Botao>
          <Link href="/">Cancelar</Link>
        </Botao>
      </main>
    </>
  );
}
