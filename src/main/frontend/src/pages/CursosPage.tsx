// src/pages/CursosPage.tsx
import { useEffect, useState } from "react";
import api from "../services/api";
import { temPapel } from "../services/auth";
import { lerErros } from "../services/erros";
import type { Curso } from "../types/Curso";
import CursoForm from "../components/CursoForm";
import CursoLista from "../components/CursoLista";

function CursosPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [editando, setEditando] = useState<Curso | null>(null);
  const [versaoCapa, setVersaoCapa] = useState(() => Date.now());
  const [erro, setErro] = useState("");
  const ehAdmin = temPapel("ADMIN");

  function carregarCursos() {
    api.get<Curso[]>("/cursos").then((resposta) => {
      setCursos(resposta.data);
      setVersaoCapa(Date.now());
    });
  }

  useEffect(() => {
    carregarCursos();
  }, []);

  async function excluir(curso: Curso) {
    const aviso = curso.totalAvaliacoes
      ? ` As ${curso.totalAvaliacoes} avaliações dele também serão excluídas.`
      : "";
    if (!window.confirm(`Excluir o curso "${curso.nome}"?${aviso}`)) return;
    setErro("");
    try {
      await api.delete(`/cursos/${curso.id}`);
      if (editando?.id === curso.id) setEditando(null);
      carregarCursos();
    } catch (e) {
      setErro(lerErros(e).mensagem);
    }
  }

  function editar(curso: Curso) {
    setEditando(curso);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Cursos</h1>

      {ehAdmin && (
        <CursoForm cursoEditando={editando} onCancelar={() => setEditando(null)}
          onCursoSalvo={(aviso) => { carregarCursos(); setEditando(null); setErro(aviso ?? ""); }} />
      )}

      {erro && <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{erro}</div>}

      <CursoLista cursos={cursos} versaoCapa={versaoCapa} podeGerenciar={ehAdmin}
        onEditar={editar} onExcluir={excluir} />
    </div>
  );
}

export default CursosPage;
