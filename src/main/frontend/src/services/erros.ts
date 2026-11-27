// src/services/erros.ts
// Lê a resposta de erro do back-end (TratadorDeErros.java):
// { "mensagem": "...", "erros": { "campo": "mensagem do campo" } }
import axios from "axios";

export interface ErrosApi {
  mensagem: string;
  campos: Record<string, string>;
}

export function lerErros(erro: unknown): ErrosApi {
  if (axios.isAxiosError(erro)) {
    const dados = erro.response?.data as { mensagem?: string; erros?: Record<string, string> } | undefined;
    if (erro.response?.status === 403 && !dados?.mensagem) {
      return { mensagem: "Você não tem permissão para fazer isso", campos: {} };
    }
    return {
      mensagem: dados?.mensagem ?? "Não foi possível completar a operação",
      campos: dados?.erros ?? {},
    };
  }
  return { mensagem: "Erro inesperado", campos: {} };
}
