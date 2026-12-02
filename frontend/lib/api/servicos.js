import { requisicao } from "./api";

export function getServicos() {
  return requisicao("/servicos");
}

export function getServicosById(id) {
  return requisicao(`/servicos/${id}`);
}

export function createServicos(dados) {
  return requisicao("/servicos", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateServicos(id, dados) {
  return requisicao(`/servicos/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteServicos(id) {
  return requisicao(`/servicos/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}