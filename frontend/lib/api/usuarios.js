import { requisicao } from "./api";

export function getUsuarios() {
  return requisicao("/api/usuarios");
}

export function getUsuariosById(id) {
  return requisicao(`/api/usuarios/${id}`);
}

export function createUsuarios(dados) {
  return requisicao("/api/usuarios", {
    method: "POST",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function updateUsuarios(id, dados) {
  return requisicao(`/api/usuarios/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
    autenticado: true,
  });
}

export function deleteUsuarios(id) {
  return requisicao(`/api/usuarios/${id}`, {
    method: "DELETE",
    autenticado: true,
  });
}
