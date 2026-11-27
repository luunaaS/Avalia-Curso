// src/components/CursoLista.tsx
import type { Curso } from "../types/Curso";
import CursoItem from "./CursoItem";

interface CursoListaProps {
  cursos: Curso[];
  versaoCapa: number;
  podeGerenciar: boolean;
  onEditar: (curso: Curso) => void;
  onExcluir: (curso: Curso) => void;
}

function CursoLista({ cursos, versaoCapa, podeGerenciar, onEditar, onExcluir }: CursoListaProps) {
  if (cursos.length === 0) {
    return <p className="rounded-lg bg-white p-4 text-gray-500 shadow">Nenhum curso cadastrado.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cursos.map((curso) => (
        <CursoItem key={curso.id} curso={curso} versaoCapa={versaoCapa}
          podeGerenciar={podeGerenciar} onEditar={onEditar} onExcluir={onExcluir} />
      ))}
    </ul>
  );
}

export default CursoLista;
