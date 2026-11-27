// src/services/capa.ts
import api from "./api";

// URL pública da imagem de capa. "versao" força o navegador a buscar a imagem nova após um upload.
export function urlCapa(cursoId: number, versao: number = 0) {
  return `${api.defaults.baseURL}/cursos/${cursoId}/capa?v=${versao}`;
}
