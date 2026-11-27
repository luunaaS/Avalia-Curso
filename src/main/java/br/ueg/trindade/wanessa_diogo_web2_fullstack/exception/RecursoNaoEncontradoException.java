package br.ueg.trindade.wanessa_diogo_web2_fullstack.exception;

// Lançada quando um registro não existe (resposta 404)
public class RecursoNaoEncontradoException extends RuntimeException {
    public RecursoNaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}
