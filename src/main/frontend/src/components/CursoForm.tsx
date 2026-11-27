// src/components/CursoForm.tsx
// Formulário controlado (useState + useEffect) para cadastrar e editar cursos,
// com upload e pré-visualização da imagem de capa.
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import api from "../services/api";
import { lerErros } from "../services/erros";
import type { Curso } from "../types/Curso";
import Botao from "./Botao";
import CampoErro from "./CampoErro";
import { urlCapa } from "../services/capa";

interface CursoFormProps {
  cursoEditando: Curso | null;
  // aviso: mensagem para a página exibir (ex.: o curso salvou, mas a imagem não)
  onCursoSalvo: (aviso?: string) => void;
  onCancelar: () => void;
}

function CursoForm({ cursoEditando, onCursoSalvo, onCancelar }: CursoFormProps) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [cargaHoraria, setCargaHoraria] = useState("");
  const [professor, setProfessor] = useState("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [removerCapa, setRemoverCapa] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);
  // Trocar a key recria o <input type="file"> e apaga o nome do arquivo escolhido
  const [chaveArquivo, setChaveArquivo] = useState(0);

  // Preenche os campos com o curso (ou limpa, quando curso é null)
  function preencher(curso: Curso | null) {
    setNome(curso?.nome ?? "");
    setDescricao(curso?.descricao ?? "");
    setCargaHoraria(curso ? String(curso.cargaHoraria) : "");
    setProfessor(curso?.professor ?? "");
    setArquivo(null);
    setPreview(curso?.temCapa ? urlCapa(curso.id, Date.now()) : null);
    setRemoverCapa(false);
    setErros({});
    setMensagem("");
    setChaveArquivo((chave) => chave + 1);
  }

  // Sempre que o curso em edição muda, atualiza o formulário
  useEffect(() => {
    preencher(cursoEditando);
  }, [cursoEditando]);

  // Libera da memória a URL temporária criada para a pré-visualização
  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function escolherArquivo(e: ChangeEvent<HTMLInputElement>) {
    const escolhido = e.target.files?.[0] ?? null;
    setErros((atual) => ({ ...atual, arquivo: "" }));
    if (!escolhido) return;

    // Conferência rápida no navegador; o back-end valida de novo
    if (!escolhido.type.startsWith("image/")) {
      setErros((atual) => ({ ...atual, arquivo: "Escolha um arquivo de imagem" }));
      e.target.value = "";
      return;
    }
    if (escolhido.size > 2 * 1024 * 1024) {
      setErros((atual) => ({ ...atual, arquivo: "A imagem pode ter no máximo 2 MB" }));
      e.target.value = "";
      return;
    }

    setArquivo(escolhido);
    setRemoverCapa(false);
    setPreview(URL.createObjectURL(escolhido));
  }

  function tirarCapa() {
    setChaveArquivo((chave) => chave + 1);
    setArquivo(null);
    setPreview(null);
    setRemoverCapa(Boolean(cursoEditando?.temCapa));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErros({});
    setMensagem("");
    setSalvando(true);

    const dados = {
      nome,
      descricao,
      cargaHoraria: cargaHoraria === "" ? null : Number(cargaHoraria),
      professor,
    };

    try {
      const resposta = cursoEditando
        ? await api.put<Curso>(`/cursos/${cursoEditando.id}`, dados)
        : await api.post<Curso>("/cursos", dados);

      const id = resposta.data.id;
      if (arquivo) {
        const formData = new FormData();
        formData.append("arquivo", arquivo);
        try {
          await api.post(`/cursos/${id}/capa`, formData);
        } catch (erro) {
          preencher(null);
          // O curso foi salvo, só a imagem falhou
          onCursoSalvo(`Curso salvo, mas a imagem não foi enviada: ${lerErros(erro).mensagem}`);
          return;
        }
      } else if (removerCapa) {
        await api.delete(`/cursos/${id}/capa`);
      }

      preencher(null);
      onCursoSalvo();
    } catch (erro) {
      const lidos = lerErros(erro);
      setErros(lidos.campos);
      setMensagem(lidos.mensagem);
    } finally {
      setSalvando(false);
    }
  }

  const campo = (temErro: boolean) =>
    `w-full rounded-md border px-3 py-2 focus:outline-none ${temErro ? "border-red-500" : "border-gray-300 focus:border-blue-500"}`;
  const rotulo = "mb-1 block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-6 rounded-lg bg-white p-4 shadow">
      <h2 className="mb-3 text-lg font-semibold text-gray-800">
        {cursoEditando ? `Editando: ${cursoEditando.nome}` : "Novo curso"}
      </h2>

      {mensagem && (
        <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{mensagem}</div>
      )}

      <div className="grid gap-4 md:grid-cols-[1fr_200px]">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className={rotulo} htmlFor="nome">Nome</label>
            <input id="nome" className={campo(!!erros.nome)} value={nome}
              onChange={(e) => setNome(e.target.value)} />
            <CampoErro mensagem={erros.nome} />
          </div>
          <div>
            <label className={rotulo} htmlFor="professor">Professor</label>
            <input id="professor" className={campo(!!erros.professor)} value={professor}
              onChange={(e) => setProfessor(e.target.value)} />
            <CampoErro mensagem={erros.professor} />
          </div>
          <div>
            <label className={rotulo} htmlFor="cargaHoraria">Carga horária (horas)</label>
            <input id="cargaHoraria" type="number" className={campo(!!erros.cargaHoraria)}
              value={cargaHoraria} onChange={(e) => setCargaHoraria(e.target.value)} />
            <CampoErro mensagem={erros.cargaHoraria} />
          </div>
          <div className="md:col-span-2">
            <label className={rotulo} htmlFor="descricao">Descrição</label>
            <textarea id="descricao" rows={3} className={campo(!!erros.descricao)} value={descricao}
              onChange={(e) => setDescricao(e.target.value)} />
            <CampoErro mensagem={erros.descricao} />
          </div>
        </div>

        <div>
          <span className={rotulo}>Imagem de capa</span>
          {preview ? (
            <img src={preview} alt="Pré-visualização da capa"
              className="mb-2 h-32 w-full rounded-md object-cover" />
          ) : (
            <div className="mb-2 flex h-32 w-full items-center justify-center rounded-md border-2 border-dashed border-gray-300 text-sm text-gray-400">
              Sem imagem
            </div>
          )}
          <input key={chaveArquivo} type="file" accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={escolherArquivo} className="w-full text-sm" />
          {preview && (
            <button type="button" onClick={tirarCapa}
              className="mt-1 text-sm text-red-600 hover:underline">Remover imagem</button>
          )}
          <CampoErro mensagem={erros.arquivo} />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Botao type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : cursoEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {cursoEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>Cancelar</Botao>
        )}
      </div>
    </form>
  );
}

export default CursoForm;
