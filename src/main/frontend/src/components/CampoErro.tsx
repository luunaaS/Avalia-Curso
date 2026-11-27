// src/components/CampoErro.tsx
// Mensagem de erro de validação embaixo de um campo do formulário
function CampoErro({ mensagem }: { mensagem?: string }) {
  if (!mensagem) return null;
  return <p className="mt-1 text-sm text-red-600">{mensagem}</p>;
}

export default CampoErro;
