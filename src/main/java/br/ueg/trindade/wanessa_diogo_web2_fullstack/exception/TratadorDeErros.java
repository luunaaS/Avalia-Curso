package br.ueg.trindade.wanessa_diogo_web2_fullstack.exception;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

// Converte as exceções em respostas JSON que o front consegue exibir.
// Formato: { "mensagem": "...", "erros": { "campo": "mensagem do campo" } }
@RestControllerAdvice
public class TratadorDeErros {

    // Bean Validation (@Valid) falhou: devolve a mensagem de cada campo
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> validacao(MethodArgumentNotValidException ex) {
        Map<String, String> erros = new LinkedHashMap<>();
        for (FieldError erro : ex.getBindingResult().getFieldErrors()) {
            // Se o campo tem mais de um erro, "obrigatório" é o mais útil de mostrar
            boolean obrigatorio = "NotBlank".equals(erro.getCode()) || "NotNull".equals(erro.getCode());
            if (obrigatorio) {
                erros.put(erro.getField(), erro.getDefaultMessage());
            } else {
                erros.putIfAbsent(erro.getField(), erro.getDefaultMessage());
            }
        }
        return ResponseEntity.badRequest()
                .body(Map.of("mensagem", "Verifique os campos do formulário", "erros", erros));
    }

    @ExceptionHandler(RegraNegocioException.class)
    public ResponseEntity<Map<String, Object>> regraNegocio(RegraNegocioException ex) {
        return ResponseEntity.badRequest().body(Map.of("mensagem", ex.getMessage()));
    }

    @ExceptionHandler(RecursoNaoEncontradoException.class)
    public ResponseEntity<Map<String, Object>> naoEncontrado(RecursoNaoEncontradoException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensagem", ex.getMessage()));
    }

    @ExceptionHandler(AcessoNegadoException.class)
    public ResponseEntity<Map<String, Object>> acessoNegado(AcessoNegadoException ex) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("mensagem", ex.getMessage()));
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<Map<String, Object>> arquivoGrande(MaxUploadSizeExceededException ex) {
        return ResponseEntity.badRequest().body(Map.of("mensagem", "A imagem pode ter no máximo 2 MB"));
    }
}
