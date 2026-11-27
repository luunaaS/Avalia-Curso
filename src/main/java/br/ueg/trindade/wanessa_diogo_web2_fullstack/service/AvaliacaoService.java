package br.ueg.trindade.wanessa_diogo_web2_fullstack.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.dto.AvaliacaoRequest;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.exception.AcessoNegadoException;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.exception.RegraNegocioException;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Curso;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Usuario;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.AvaliacaoRepository;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.CursoRepository;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.UsuarioRepository;

@Service
public class AvaliacaoService {

    @Autowired
    private AvaliacaoRepository avaliacaoRepository;

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Transactional(readOnly = true)
    public List<Avaliacao> listar(Long cursoId) {
        if (cursoId != null) {
            return avaliacaoRepository.findByCursoIdOrderByDataDescIdDesc(cursoId);
        }
        return avaliacaoRepository.findAllByOrderByDataDescIdDesc();
    }

    @Transactional(readOnly = true)
    public Avaliacao buscarPorId(Long id) {
        return avaliacaoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Avaliação não encontrada"));
    }

    @Transactional
    public Avaliacao criar(AvaliacaoRequest dados, String username) {
        Curso curso = buscarCurso(dados.cursoId());
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado"));

        // Regra de negócio: cada usuário avalia um curso uma única vez
        if (avaliacaoRepository.existsByCursoIdAndUsuarioUsername(curso.getId(), username)) {
            throw new RegraNegocioException(
                    "Você já avaliou o curso \"" + curso.getNome() + "\". Edite a avaliação existente.");
        }

        Avaliacao avaliacao = new Avaliacao();
        avaliacao.setCurso(curso);
        avaliacao.setUsuario(usuario);
        avaliacao.setNota(dados.nota());
        avaliacao.setComentario(limpar(dados.comentario()));
        // Regra de negócio: a data é definida pelo sistema, não pelo usuário
        avaliacao.setData(LocalDate.now());
        return avaliacaoRepository.save(avaliacao);
    }

    @Transactional
    public Avaliacao atualizar(Long id, AvaliacaoRequest dados, String username) {
        Avaliacao avaliacao = buscarPorId(id);

        // Regra de negócio: só quem escreveu a avaliação pode editá-la
        if (!avaliacao.getUsuario().getUsername().equals(username)) {
            throw new AcessoNegadoException("Você só pode editar as suas próprias avaliações");
        }

        Curso curso = buscarCurso(dados.cursoId());
        boolean trocouDeCurso = !curso.getId().equals(avaliacao.getCurso().getId());
        if (trocouDeCurso && avaliacaoRepository.existsByCursoIdAndUsuarioUsername(curso.getId(), username)) {
            throw new RegraNegocioException("Você já avaliou o curso \"" + curso.getNome() + "\"");
        }

        avaliacao.setCurso(curso);
        avaliacao.setNota(dados.nota());
        avaliacao.setComentario(limpar(dados.comentario()));
        avaliacao.setData(LocalDate.now());
        return avaliacaoRepository.save(avaliacao);
    }

    @Transactional
    public void excluir(Long id, String username, boolean ehAdmin) {
        Avaliacao avaliacao = buscarPorId(id);

        // Regra de negócio: o autor exclui a própria avaliação; o ADMIN pode excluir qualquer uma
        if (!ehAdmin && !avaliacao.getUsuario().getUsername().equals(username)) {
            throw new AcessoNegadoException("Você só pode excluir as suas próprias avaliações");
        }
        avaliacaoRepository.delete(avaliacao);
    }

    private Curso buscarCurso(Long cursoId) {
        return cursoRepository.findById(cursoId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Curso não encontrado"));
    }

    private String limpar(String texto) {
        if (texto == null || texto.isBlank()) {
            return null;
        }
        return texto.trim();
    }
}
