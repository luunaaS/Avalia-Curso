package br.ueg.trindade.wanessa_diogo_web2_fullstack.model;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Transient;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
public class Curso {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O nome do curso é obrigatório")
    @Size(min = 3, max = 100, message = "O nome deve ter entre 3 e 100 caracteres")
    private String nome;

    @Size(max = 1000, message = "A descrição pode ter no máximo 1000 caracteres")
    @Column(length = 1000)
    private String descricao;

    @NotNull(message = "A carga horária é obrigatória")
    @Min(value = 1, message = "A carga horária deve ser de pelo menos 1 hora")
    @Max(value = 1000, message = "A carga horária pode ser de no máximo 1000 horas")
    private Integer cargaHoraria;

    @NotBlank(message = "O nome do professor é obrigatório")
    @Size(max = 100, message = "O nome do professor pode ter no máximo 100 caracteres")
    private String professor;

    // Nome do arquivo da imagem de capa salvo em disco (app.upload.dir)
    @JsonIgnore
    private String capaArquivo;

    // Um curso tem N avaliações. Excluir o curso exclui as avaliações dele.
    @OneToMany(mappedBy = "curso", cascade = CascadeType.REMOVE, orphanRemoval = true)
    @JsonIgnore
    private List<Avaliacao> avaliacoes = new ArrayList<>();

    // Campos calculados pelo CursoService, não são gravados no banco
    @Transient
    private Double mediaNotas;

    @Transient
    private Integer totalAvaliacoes;

    public Curso() {
    }

    public Curso(String nome, String descricao, Integer cargaHoraria, String professor) {
        this.nome = nome;
        this.descricao = descricao;
        this.cargaHoraria = cargaHoraria;
        this.professor = professor;
    }

    // Informa ao front se o curso tem capa, sem expor o nome do arquivo
    public boolean isTemCapa() {
        return capaArquivo != null;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Integer getCargaHoraria() {
        return cargaHoraria;
    }

    public void setCargaHoraria(Integer cargaHoraria) {
        this.cargaHoraria = cargaHoraria;
    }

    public String getProfessor() {
        return professor;
    }

    public void setProfessor(String professor) {
        this.professor = professor;
    }

    public String getCapaArquivo() {
        return capaArquivo;
    }

    public void setCapaArquivo(String capaArquivo) {
        this.capaArquivo = capaArquivo;
    }

    public List<Avaliacao> getAvaliacoes() {
        return avaliacoes;
    }

    public void setAvaliacoes(List<Avaliacao> avaliacoes) {
        this.avaliacoes = avaliacoes;
    }

    public Double getMediaNotas() {
        return mediaNotas;
    }

    public void setMediaNotas(Double mediaNotas) {
        this.mediaNotas = mediaNotas;
    }

    public Integer getTotalAvaliacoes() {
        return totalAvaliacoes;
    }

    public void setTotalAvaliacoes(Integer totalAvaliacoes) {
        this.totalAvaliacoes = totalAvaliacoes;
    }
}
