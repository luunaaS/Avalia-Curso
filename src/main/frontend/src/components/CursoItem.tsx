// src/components/CursoItem.tsx
import { Link } from "react-router-dom";
import type { Curso } from "../types/Curso";
import Botao from "./Botao";
import CapaCurso from "./CapaCurso";
import Estrelas from "./Estrelas";

interface CursoItemProps {
  curso: Curso;
  versaoCapa: number;
  podeGerenciar: boolean;
  onEditar: (curso: Curso) => void;
  onExcluir: (curso: Curso) => void;
}

function CursoItem({ curso, versaoCapa, podeGerenciar, onEditar, onExcluir }: CursoItemProps) {
  return (
    <li className="flex flex-col overflow-hidden rounded-lg bg-white shadow">
      <CapaCurso curso={curso} versao={versaoCapa} className="h-36 w-full rounded-none" />
      <div className="flex flex-1 flex-col p-4">
        <Link to={`/cursos/${curso.id}`} className="text-lg font-semibold text-blue-600 hover:underline">
          {curso.nome}
        </Link>
        <p className="text-sm text-gray-500">{curso.professor} · {curso.cargaHoraria}h</p>
        <div className="my-2 flex items-center gap-2">
          <Estrelas nota={curso.mediaNotas ?? 0} />
          <span className="text-sm text-gray-600">
            {curso.totalAvaliacoes
              ? `${curso.mediaNotas?.toFixed(1)} (${curso.totalAvaliacoes} ${curso.totalAvaliacoes === 1 ? "avaliação" : "avaliações"})`
              : "Sem avaliações"}
          </span>
        </div>
        {curso.descricao && <p className="mb-3 line-clamp-3 text-sm text-gray-700">{curso.descricao}</p>}
        {podeGerenciar && (
          <div className="mt-auto flex gap-2">
            <Botao variante="neutro" onClick={() => onEditar(curso)}>Editar</Botao>
            <Botao variante="perigo" onClick={() => onExcluir(curso)}>Excluir</Botao>
          </div>
        )}
      </div>
    </li>
  );
}

export default CursoItem;
