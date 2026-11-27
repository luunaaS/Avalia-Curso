package br.ueg.trindade.wanessa_diogo_web2_fullstack.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Avaliacao;

public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Long> {

    List<Avaliacao> findByCursoIdOrderByDataDescIdDesc(Long cursoId);

    List<Avaliacao> findAllByOrderByDataDescIdDesc();

    boolean existsByCursoIdAndUsuarioUsername(Long cursoId, String username);

    @Query("select avg(a.nota) from Avaliacao a where a.curso.id = :cursoId")
    Double mediaDoCurso(@Param("cursoId") Long cursoId);

    long countByCursoId(Long cursoId);
}
