import { requisicao } from "./api";

export function cadastrarUsuario(dados) {
  return requisicao("/api/auth/cadastro", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export function loginUsuario(dados) {
  return requisicao("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export function getUsuarioLogado() {
  return requisicao("/api/auth/me", {
    autenticado: true,
  });
}
