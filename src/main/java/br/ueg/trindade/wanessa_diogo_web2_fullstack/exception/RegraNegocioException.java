package br.ueg.trindade.wanessa_diogo_web2_fullstack.exception;

// Lançada quando uma regra de negócio é violada (resposta 400)
public class RegraNegocioException extends RuntimeException {
    public RegraNegocioException(String mensagem) {
        super(mensagem);
    }
}
