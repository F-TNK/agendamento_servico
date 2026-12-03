import { requisicao } from "./api";

export function getServicos() {
  return requisicao("/api/servicos");
}

export function getServicosById(id) {
  return requisicao(`/api/servicos/${id}`);
}

export function createServicos(dados) {
  return requisicao("/api/servicos", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateServicos(id, dados) {
  return requisicao(`/api/servicos/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteServicos(id) {
  return requisicao(`/api/servicos/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}
