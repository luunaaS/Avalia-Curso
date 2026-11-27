// src/components/AvaliacaoForm.tsx
// Formulário controlado (useState + useEffect) para criar e editar avaliações.
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api from "../services/api";
import { lerErros } from "../services/erros";
import type { Avaliacao } from "../types/Avaliacao";
import type { Curso } from "../types/Curso";
import Botao from "./Botao";
import CampoErro from "./CampoErro";
import Estrelas from "./Estrelas";

const LIMITE_COMENTARIO = 500;
const ROTULOS = ["", "Péssimo", "Ruim", "Regular", "Bom", "Excelente"];

interface AvaliacaoFormProps {
  cursos: Curso[];
  avaliacaoEditando: Avaliacao | null;
  cursoInicial?: number | null;
  onAvaliacaoSalva: () => void;
  onCancelar: () => void;
}

function AvaliacaoForm({ cursos, avaliacaoEditando, cursoInicial, onAvaliacaoSalva, onCancelar }: AvaliacaoFormProps) {
  const [cursoId, setCursoId] = useState("");
  const [nota, setNota] = useState(0);
  const [comentario, setComentario] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  function preencher(avaliacao: Avaliacao | null) {
    setCursoId(avaliacao ? String(avaliacao.curso.id) : cursoInicial ? String(cursoInicial) : "");
    setNota(avaliacao?.nota ?? 0);
    setComentario(avaliacao?.comentario ?? "");
    setErros({});
    setMensagem("");
  }

  // Quando a avaliação em edição (ou o curso escolhido no filtro) muda, atualiza o formulário
  useEffect(() => {
    preencher(avaliacaoEditando);
  }, [avaliacaoEditando, cursoInicial]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErros({});
    setMensagem("");
    setSalvando(true);

    const dados = {
      cursoId: cursoId === "" ? null : Number(cursoId),
      nota: nota === 0 ? null : nota,
      comentario,
    };

    try {
      if (avaliacaoEditando) {
        await api.put(`/avaliacoes/${avaliacaoEditando.id}`, dados);
      } else {
        await api.post("/avaliacoes", dados);
      }
      preencher(null);
      onAvaliacaoSalva();
    } catch (erro) {
      const lidos = lerErros(erro);
      setErros(lidos.campos);
      setMensagem(lidos.mensagem);
    } finally {
      setSalvando(false);
    }
  }

  const rotulo = "mb-1 block text-sm font-medium text-gray-700";
  const campo = (temErro: boolean) =>
    `w-full rounded-md border px-3 py-2 focus:outline-none ${temErro ? "border-red-500" : "border-gray-300 focus:border-blue-500"}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-6 rounded-lg bg-white p-4 shadow">
      <h2 className="mb-3 text-lg font-semibold text-gray-800">
        {avaliacaoEditando ? "Editar minha avaliação" : "Avaliar um curso"}
      </h2>

      {mensagem && (
        <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{mensagem}</div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className={rotulo} htmlFor="cursoId">Curso</label>
          <select id="cursoId" className={campo(!!erros.cursoId)} value={cursoId}
            onChange={(e) => setCursoId(e.target.value)}>
            <option value="">Selecione...</option>
            {cursos.map((curso) => (
              <option key={curso.id} value={curso.id}>{curso.nome}</option>
            ))}
          </select>
          <CampoErro mensagem={erros.cursoId} />
        </div>
        <div>
          <span className={rotulo}>Nota</span>
          <div className="flex items-center gap-2">
            <Estrelas nota={nota} onChange={setNota} tamanho="text-3xl" />
            <span className="text-sm text-gray-600">{ROTULOS[nota]}</span>
          </div>
          <CampoErro mensagem={erros.nota} />
        </div>
        <div className="md:col-span-2">
          <label className={rotulo} htmlFor="comentario">Comentário (opcional)</label>
          <textarea id="comentario" rows={3} className={campo(!!erros.comentario)} value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="O que você achou do curso?" />
          <div className="flex justify-between">
            <CampoErro mensagem={erros.comentario} />
            <span className={`ml-auto text-xs ${comentario.length > LIMITE_COMENTARIO ? "text-red-600" : "text-gray-400"}`}>
              {comentario.length}/{LIMITE_COMENTARIO}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Botao type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : avaliacaoEditando ? "Salvar alterações" : "Enviar avaliação"}
        </Botao>
        {avaliacaoEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>Cancelar</Botao>
        )}
      </div>
    </form>
  );
}

export default AvaliacaoForm;
