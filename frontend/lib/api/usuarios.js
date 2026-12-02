import { requisicao } from "./api";

export function getUsuarios() {
  return requisicao("/usuarios");
}

export function getUsuariosById(id) {
  return requisicao(`/usuarios/${id}`);
}

export function createUsuarios(dados) {
  return requisicao("/usuarios", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateUsuarios(id, dados) {
  return requisicao(`/usuarios/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteUsuarios(id) {
  return requisicao(`/usuarios/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}