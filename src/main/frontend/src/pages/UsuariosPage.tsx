// src/pages/UsuariosPage.tsx
import { useEffect, useState } from "react";
import api from "../services/api";
import type { Usuario } from "../types/Usuario";
import UsuarioForm from "../components/UsuarioForm";
import { Link } from "react-router-dom";
import Botao from "../components/Botao";

function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [editando, setEditando] = useState<Usuario | null>(null);

  function carregarUsuarios() {
    api.get<Usuario[]>("/usuarios").then((resposta) => {
      setUsuarios(resposta.data);
    });
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  async function excluir(id: number) {
    await api.delete(`/usuarios/${id}`);
    carregarUsuarios();
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Usuários</h1>
      <UsuarioForm key={editando?.id ?? "novo"} usuarioEditando={editando}
        onUsuarioSalvo={() => { carregarUsuarios(); setEditando(null); }} />
      <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
        {usuarios.map((usuario) => (
          <li key={usuario.id} className="flex items-center justify-between p-4">
            <Link to={`/usuarios/${usuario.id}`}
              className="font-medium text-blue-600 hover:underline">
              {usuario.nome} <span className="text-gray-500">({usuario.username})</span>
            </Link>
            <div className="flex gap-2">
              <Botao variante="neutro" onClick={() => setEditando(usuario)}>Editar</Botao>
              <Botao variante="perigo" onClick={() => excluir(usuario.id)}>Excluir</Botao>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UsuariosPage;
