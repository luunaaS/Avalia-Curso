// src/components/CapaCurso.tsx
import { urlCapa } from "../services/capa";
import type { Curso } from "../types/Curso";

interface CapaCursoProps {
  curso: Curso;
  versao?: number;
  className?: string;
}

function CapaCurso({ curso, versao = 0, className = "h-32 w-full" }: CapaCursoProps) {
  if (!curso.temCapa) {
    return (
      <div className={`flex items-center justify-center rounded-md bg-blue-100 text-3xl font-bold text-blue-500 ${className}`}>
        {curso.nome.charAt(0).toUpperCase()}
      </div>
    );
  }
  return <img src={urlCapa(curso.id, versao)} alt={`Capa de ${curso.nome}`}
    className={`rounded-md object-cover ${className}`} />;
}

export default CapaCurso;
