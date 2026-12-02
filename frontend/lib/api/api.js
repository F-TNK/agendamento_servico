import { pegarToken } from "@/lib/sessao";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function requisicao(caminho, opcoes = {}) {
  const { headers, autenticado = false, ...restoOpcoes } = opcoes;

  const cabecalhos = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (autenticado) {
    const token = pegarToken();
    if (!token) {
      throw new Error("Você precisa estar logado para realizar esta ação.");
    }
    cabecalhos.Authorization = `Bearer ${token}`;
  }

  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...restoOpcoes,
    headers: cabecalhos,
  });

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!resposta.ok) {
    if (resposta.status === 401) {
      throw new Error("Sessão expirada ou inválida. Faça login novamente.");
    }

    const mensagem =
      dados?.erro ||
      dados?.mensagem ||
      dados?.message ||
      `Erro na requisição (${resposta.status})`;
    throw new Error(mensagem);
  }

  return dados;
}
