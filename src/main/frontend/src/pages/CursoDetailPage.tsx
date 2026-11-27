// src/pages/CursoDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import type { Avaliacao } from "../types/Avaliacao";
import type { Curso } from "../types/Curso";
import Botao from "../components/Botao";
import CapaCurso from "../components/CapaCurso";
import Estrelas from "../components/Estrelas";
import AvaliacaoLista from "../components/AvaliacaoLista";

function CursoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [versaoCapa] = useState(() => Date.now());

  useEffect(() => {
    api.get<Curso>(`/cursos/${id}`)
      .then((resposta) => setCurso(resposta.data))
      .catch(() => setNaoEncontrado(true));
    api.get<Avaliacao[]>("/avaliacoes", { params: { cursoId: id } })
      .then((resposta) => setAvaliacoes(resposta.data));
  }, [id]);

  if (naoEncontrado) return <p>Curso não encontrado.</p>;
  if (!curso) return <p>Carregando...</p>;

  return (
    <div>
      <div className="mb-6 overflow-hidden rounded-lg bg-white shadow md:flex">
        <CapaCurso curso={curso} versao={versaoCapa} className="h-48 w-full rounded-none md:h-auto md:w-72" />
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800">{curso.nome}</h1>
          <p className="mb-2 text-gray-500">{curso.professor} · {curso.cargaHoraria} horas</p>
          <div className="mb-3 flex items-center gap-2">
            <Estrelas nota={curso.mediaNotas ?? 0} tamanho="text-2xl" />
            <span className="text-gray-700">
              {curso.totalAvaliacoes ? `${curso.mediaNotas?.toFixed(1)} de 5 · ${curso.totalAvaliacoes} avaliações` : "Sem avaliações"}
            </span>
          </div>
          {curso.descricao && <p className="mb-4 text-gray-700">{curso.descricao}</p>}
          <div className="flex gap-2">
            <Link to={`/avaliacoes?cursoId=${curso.id}`}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
              Avaliar este curso
            </Link>
            <Botao variante="neutro" onClick={() => navigate("/cursos")}>Voltar</Botao>
          </div>
        </div>
      </div>

      <h2 className="mb-3 text-xl font-semibold text-gray-800">Avaliações</h2>
      <AvaliacaoLista avaliacoes={avaliacoes} />
    </div>
  );
}

export default CursoDetailPage;
