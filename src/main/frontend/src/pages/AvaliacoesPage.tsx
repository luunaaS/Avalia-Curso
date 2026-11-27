// src/pages/AvaliacoesPage.tsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import { lerErros } from "../services/erros";
import type { Avaliacao } from "../types/Avaliacao";
import type { Curso } from "../types/Curso";
import AvaliacaoForm from "../components/AvaliacaoForm";
import AvaliacaoLista from "../components/AvaliacaoLista";

function AvaliacoesPage() {
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [editando, setEditando] = useState<Avaliacao | null>(null);
  const [erro, setErro] = useState("");
  // Filtro por curso fica na URL: /avaliacoes?cursoId=1
  const [parametros, setParametros] = useSearchParams();
  const filtroCurso = parametros.get("cursoId");

  function carregarAvaliacoes() {
    api.get<Avaliacao[]>("/avaliacoes", { params: { cursoId: filtroCurso ?? undefined } })
      .then((resposta) => setAvaliacoes(resposta.data));
  }

  useEffect(() => {
    api.get<Curso[]>("/cursos").then((resposta) => setCursos(resposta.data));
  }, []);

  useEffect(() => {
    carregarAvaliacoes();
  }, [filtroCurso]);

  function filtrar(cursoId: string) {
    setEditando(null);
    setParametros(cursoId ? { cursoId } : {});
  }

  async function excluir(avaliacao: Avaliacao) {
    if (!window.confirm(`Excluir a avaliação de ${avaliacao.usuario.nome} sobre "${avaliacao.curso.nome}"?`)) return;
    setErro("");
    try {
      await api.delete(`/avaliacoes/${avaliacao.id}`);
      if (editando?.id === avaliacao.id) setEditando(null);
      carregarAvaliacoes();
    } catch (e) {
      setErro(lerErros(e).mensagem);
    }
  }

  function editar(avaliacao: Avaliacao) {
    setEditando(avaliacao);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Avaliações</h1>

      <AvaliacaoForm cursos={cursos} avaliacaoEditando={editando}
        cursoInicial={filtroCurso ? Number(filtroCurso) : null}
        onCancelar={() => setEditando(null)}
        onAvaliacaoSalva={() => { carregarAvaliacoes(); setEditando(null); }} />

      <div className="mb-3 flex items-center gap-2">
        <label htmlFor="filtro" className="text-sm font-medium text-gray-700">Mostrar avaliações de:</label>
        <select id="filtro" value={filtroCurso ?? ""} onChange={(e) => filtrar(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm">
          <option value="">Todos os cursos</option>
          {cursos.map((curso) => (
            <option key={curso.id} value={curso.id}>{curso.nome}</option>
          ))}
        </select>
      </div>

      {erro && <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{erro}</div>}

      <AvaliacaoLista avaliacoes={avaliacoes} onEditar={editar} onExcluir={excluir} />
    </div>
  );
}

export default AvaliacoesPage;
