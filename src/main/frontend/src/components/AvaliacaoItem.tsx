// src/components/AvaliacaoItem.tsx
import { Link } from "react-router-dom";
import type { Avaliacao } from "../types/Avaliacao";
import Botao from "./Botao";
import Estrelas from "./Estrelas";

interface AvaliacaoItemProps {
  avaliacao: Avaliacao;
  podeEditar: boolean;
  podeExcluir: boolean;
  onEditar: (avaliacao: Avaliacao) => void;
  onExcluir: (avaliacao: Avaliacao) => void;
}

function formatarData(data: string) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function AvaliacaoItem({ avaliacao, podeEditar, podeExcluir, onEditar, onExcluir }: AvaliacaoItemProps) {
  return (
    <li className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Estrelas nota={avaliacao.nota} />
          <Link to={`/cursos/${avaliacao.curso.id}`} className="font-medium text-blue-600 hover:underline">
            {avaliacao.curso.nome}
          </Link>
        </div>
        <p className="text-sm text-gray-500">
          {avaliacao.usuario.nome} · {formatarData(avaliacao.data)}
        </p>
        {avaliacao.comentario && <p className="mt-1 text-gray-700">{avaliacao.comentario}</p>}
      </div>
      {(podeEditar || podeExcluir) && (
        <div className="flex shrink-0 gap-2">
          {podeEditar && <Botao variante="neutro" onClick={() => onEditar(avaliacao)}>Editar</Botao>}
          {podeExcluir && <Botao variante="perigo" onClick={() => onExcluir(avaliacao)}>Excluir</Botao>}
        </div>
      )}
    </li>
  );
}

export default AvaliacaoItem;
