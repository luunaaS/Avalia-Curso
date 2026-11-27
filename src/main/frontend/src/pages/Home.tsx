// src/pages/Home.tsx
import { Link } from "react-router-dom";
import { obterSessao } from "../services/auth";
function Home() {
    const sessao = obterSessao();
    return (
        <div className="rounded-lg bg-white p-8 text-center shadow">
            <h1 className="mb-2 text-3xl font-bold text-blue-600">Bem-vindo ao AvaliaCurso!</h1>
            <p className="mb-1 text-gray-700">Olá, {sessao?.nome ?? "visitante"}.</p>
            <p className="mb-6 text-gray-600">Veja os cursos disponíveis e conte o que você achou de cada um.</p>
            <div className="flex justify-center gap-3">
                <Link to="/cursos" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Ver cursos</Link>
                <Link to="/avaliacoes" className="rounded-md bg-gray-600 px-4 py-2 text-white hover:bg-gray-700">Avaliar um curso</Link>
            </div>
        </div>
    );
}
export default Home;
