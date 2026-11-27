package br.ueg.trindade.wanessa_diogo_web2_fullstack.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

// Dados que o front envia para criar ou editar uma avaliação.
// O usuário não vem aqui: ele é sempre o usuário logado (token JWT).
public record AvaliacaoRequest(
        @NotNull(message = "Escolha o curso") Long cursoId,

        @NotNull(message = "A nota é obrigatória")
        @Min(value = 1, message = "A nota deve ser no mínimo 1")
        @Max(value = 5, message = "A nota deve ser no máximo 5") Integer nota,

        @Size(max = 500, message = "O comentário pode ter no máximo 500 caracteres") String comentario) {
}
