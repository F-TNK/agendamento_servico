"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import FormServico from "@/components/FormServico/FormServico";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import {
  getServicosById,
  updateServicos,
  deleteServicos,
} from "@/lib/api/servicos";
import { getCategorias } from "@/lib/api/categorias";

export default function EditarServico() {
  const { id } = useParams();
  const router = useRouter();
  const [servico, setServico] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const [item, listaCategorias] = await Promise.all([
          getServicosById(id),
          getCategorias(),
        ]);

        setServico({
          ...item,
          categoriaId: item.categoriaId,
          duracaoMin: item.duracaoMin,
        });
        setCategorias(listaCategorias);
      } catch (e) {
        setErro(e.message);
      }
      setCarregando(false);
    }
    carregar();
  }, [id]);

  async function edit(dados) {
    try {
      await updateServicos(id, dados);
      router.push("/");
    } catch (e) {
      setErro(e.message);
    }
  }

  async function del() {
    if (!confirm("Deseja realmente excluir este serviço?")) return;

    try {
      await deleteServicos(id);
      router.push("/");
    } catch (e) {
      setErro(e.message);
    }
  }

  if (carregando) return <Carregando />;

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

  return (
    <>
      <Cabecalho titulo="Editar Serviço" subtitulo="" />
      <main>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

        <FormServico
          servicoInicial={servico}
          categorias={categorias}
          aoSalvar={edit}
          hrefCancelar={`/servicos/${id}`}
          aoExcluir={del}
        />

        {/* <div>
          <Botao onClick={del}>Excluir</Botao>
          <Botao>
            <Link href={`/servicos/${id}`}>Cancelar</Link>
          </Botao>
        </div> */}
      </main>
    </>
  );
}
