package br.ueg.trindade.wanessa_diogo_web2_fullstack.exception;

// Lançada quando o usuário tenta alterar algo que não é dele (resposta 403)
public class AcessoNegadoException extends RuntimeException {
    public AcessoNegadoException(String mensagem) {
        super(mensagem);
    }
}
