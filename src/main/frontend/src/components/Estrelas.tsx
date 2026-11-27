// src/components/Estrelas.tsx
// Mostra uma nota de 1 a 5 em estrelas. Com onChange, vira um seletor clicável.
interface EstrelasProps {
  nota: number;
  onChange?: (nota: number) => void;
  tamanho?: string;
}

function Estrelas({ nota, onChange, tamanho = "text-xl" }: EstrelasProps) {
  return (
    <span className={`inline-flex ${tamanho}`} aria-label={`Nota ${nota} de 5`}>
      {[1, 2, 3, 4, 5].map((valor) => {
        const cheia = valor <= Math.round(nota);
        const estrela = <span className={cheia ? "text-yellow-400" : "text-gray-300"}>★</span>;
        return onChange ? (
          <button key={valor} type="button" onClick={() => onChange(valor)}
            className="px-0.5 hover:scale-110" title={`${valor} de 5`}>
            {estrela}
          </button>
        ) : (
          <span key={valor}>{estrela}</span>
        );
      })}
    </span>
  );
}

export default Estrelas;
