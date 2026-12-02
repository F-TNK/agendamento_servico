import { requisicao } from "./api";

export function getCategorias() {
  return requisicao("/categorias");
}

export function getCategoriasById(id) {
  return requisicao(`/categorias/${id}`);
}

export function createCategorias(dados) {
  return requisicao("/categorias", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateCategorias(id, dados) {
  return requisicao(`/categorias/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteCategorias(id) {
  return requisicao(`/categorias/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}