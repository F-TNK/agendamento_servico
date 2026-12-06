"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createServicos } from "@/lib/api/servicos";
import { getCategorias } from "@/lib/api/categorias";
import Link from "next/link";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import FormServico from "@/components/FormServico/FormServico";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";

export default function NovoServico() {
  const router = useRouter();

  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const lista = await getCategorias();
        setCategorias(lista);
      } catch (e) {
        setErro(e.message || "Não foi possível carregar as categorias.");
      } finally {
        setCarregando(false);
      }
    }
    carregarCategorias();
  }, []);

  const salvarServico = async (dados) => {
    try {
      setErro("");
      await createServicos(dados);
      router.push("/");
    } catch (e) {
      setErro(e.message || "Não foi possível cadastrar o serviço.");
    }
  };

  if (carregando) return <Carregando />;

  return (
    <>
      <Cabecalho titulo="Novo Serviço" subtitulo="" />
      <main>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        <FormServico
          categorias={categorias}
          aoSalvar={salvarServico}
          hrefCancelar="/"
        />

        {/* <Botao>
          <Link href="/">Cancelar</Link>
        </Botao> */}
      </main>
    </>
  );
}
