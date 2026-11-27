// src/components/AvaliacaoLista.tsx
import { obterSessao, temPapel } from "../services/auth";
import type { Avaliacao } from "../types/Avaliacao";
import AvaliacaoItem from "./AvaliacaoItem";

interface AvaliacaoListaProps {
  avaliacoes: Avaliacao[];
  onEditar?: (avaliacao: Avaliacao) => void;
  onExcluir?: (avaliacao: Avaliacao) => void;
}

function AvaliacaoLista({ avaliacoes, onEditar, onExcluir }: AvaliacaoListaProps) {
  const username = obterSessao()?.username;
  const ehAdmin = temPapel("ADMIN");

  if (avaliacoes.length === 0) {
    return <p className="rounded-lg bg-white p-4 text-gray-500 shadow">Nenhuma avaliação ainda.</p>;
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {avaliacoes.map((avaliacao) => {
        // Mesmas regras do back-end: o autor edita e exclui; o ADMIN também exclui
        const ehAutor = avaliacao.usuario.username === username;
        return (
          <AvaliacaoItem key={avaliacao.id} avaliacao={avaliacao}
            podeEditar={!!onEditar && ehAutor}
            podeExcluir={!!onExcluir && (ehAutor || ehAdmin)}
            onEditar={(a) => onEditar?.(a)} onExcluir={(a) => onExcluir?.(a)} />
        );
      })}
    </ul>
  );
}

export default AvaliacaoLista;
