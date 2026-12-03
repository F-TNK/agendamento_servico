import { requisicao } from "./api";

export function getCategorias() {
  return requisicao("/api/categorias");
}

export function getCategoriasById(id) {
  return requisicao(`/api/categorias/${id}`);
}

export function createCategorias(dados) {
  return requisicao("/api/categorias", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateCategorias(id, dados) {
  return requisicao(`/api/categorias/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteCategorias(id) {
  return requisicao(`/api/categorias/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}
