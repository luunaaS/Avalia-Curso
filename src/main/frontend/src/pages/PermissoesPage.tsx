import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import type { Permissao } from "../types/Permissao";

function PermissoesPage() {
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);

  useEffect(() => {
    api.get<Permissao[]>("/permissoes").then((resposta) => {
      setPermissoes(resposta.data);
    });
  }, []);

  return (
    <div>
      <h1>Permissões</h1>

      <ul>
        {permissoes.map((permissao) => (
          <li key={permissao.id}>
            <Link to={`/permissoes/${permissao.id}`}>
              <strong>{permissao.nome}</strong> — {permissao.descricao}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PermissoesPage;
