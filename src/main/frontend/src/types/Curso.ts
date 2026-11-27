export interface Curso {
  id: number;
  nome: string;
  descricao: string | null;
  cargaHoraria: number;
  professor: string;
  temCapa: boolean;
  mediaNotas?: number | null;
  totalAvaliacoes?: number;
}
