import type { Curso } from "./Curso";

export interface Avaliacao {
  id: number;
  nota: number;
  comentario: string | null;
  data: string; // "2026-11-27"
  curso: Curso;
  usuario: { id: number; nome: string; username: string };
}
