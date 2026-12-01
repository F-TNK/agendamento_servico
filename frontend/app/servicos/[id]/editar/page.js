"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import FormServico from "@/components/FormServico/FormServico";
import Botao from "@/components/Botao/Botao";
import { CATEGORIAS, SERVICOS } from "@/dados/exemplo";

export default function EditarServico() {
  const { id } = useParams();
  const router = useRouter();

  const servico = SERVICOS.find((s) => String(s.id) === String(id));

  if (!servico) {
    return (
      <div>
        <p>Serviço não encontrado.</p>
        <Botao>
          <Link href="/">Voltar para a lista</Link>
        </Botao>
      </div>
    );
  }

  const updateServico = (dados) => {
    console.log("Dados editados:", { id: servico.id, ...dados });
    router.push("/");
  };

  return (
    <>
      <Cabecalho titulo="Editar Serviço" subtitulo="" />
      <main>
        <FormServico
          servicoInicial={servico}
          categorias={CATEGORIAS}
          aoSalvar={updateServico}
        />
        <Botao>
          <Link href={`/servicos/${servico.id}`}>Cancelar</Link>
        </Botao>
      </main>
    </>
  );
}
