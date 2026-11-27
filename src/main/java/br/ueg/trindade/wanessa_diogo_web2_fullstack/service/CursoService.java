package br.ueg.trindade.wanessa_diogo_web2_fullstack.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.exception.RegraNegocioException;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Curso;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.AvaliacaoRepository;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.CursoRepository;

@Service
public class CursoService {

    // Tipos de imagem aceitos para a capa e a extensão usada ao salvar
    private static final Map<String, String> TIPOS_PERMITIDOS = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp",
            "image/gif", ".gif");

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private AvaliacaoRepository avaliacaoRepository;

    @Value("${app.upload.dir}")
    private String pastaUpload;

    @Transactional(readOnly = true)
    public List<Curso> listarTodos() {
        List<Curso> cursos = cursoRepository.findAll();
        cursos.forEach(this::calcularEstatisticas);
        return cursos;
    }

    @Transactional(readOnly = true)
    public Curso buscarPorId(Long id) {
        Curso curso = cursoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Curso não encontrado"));
        calcularEstatisticas(curso);
        return curso;
    }

    // Regra de negócio: a média e o total de avaliações são calculados aqui
    private void calcularEstatisticas(Curso curso) {
        Double media = avaliacaoRepository.mediaDoCurso(curso.getId());
        curso.setMediaNotas(media == null ? null : Math.round(media * 10) / 10.0);
        curso.setTotalAvaliacoes((int) avaliacaoRepository.countByCursoId(curso.getId()));
    }

    @Transactional
    public Curso criar(Curso curso) {
        // Regra de negócio: não pode haver dois cursos com o mesmo nome
        if (cursoRepository.existsByNomeIgnoreCase(curso.getNome().trim())) {
            throw new RegraNegocioException("Já existe um curso com o nome \"" + curso.getNome().trim() + "\"");
        }
        curso.setId(null);
        curso.setNome(curso.getNome().trim());
        curso.setCapaArquivo(null);
        Curso salvo = cursoRepository.save(curso);
        calcularEstatisticas(salvo);
        return salvo;
    }

    @Transactional
    public Curso atualizar(Long id, Curso dados) {
        Curso curso = buscarPorId(id);
        if (cursoRepository.existsByNomeIgnoreCaseAndIdNot(dados.getNome().trim(), id)) {
            throw new RegraNegocioException("Já existe um curso com o nome \"" + dados.getNome().trim() + "\"");
        }
        curso.setNome(dados.getNome().trim());
        curso.setDescricao(dados.getDescricao());
        curso.setCargaHoraria(dados.getCargaHoraria());
        curso.setProfessor(dados.getProfessor());
        Curso salvo = cursoRepository.save(curso);
        calcularEstatisticas(salvo);
        return salvo;
    }

    @Transactional
    public void excluir(Long id) {
        Curso curso = buscarPorId(id);
        apagarArquivo(curso.getCapaArquivo());
        // As avaliações do curso são excluídas junto (cascade REMOVE)
        cursoRepository.delete(curso);
    }

    @Transactional
    public Curso salvarCapa(Long id, MultipartFile arquivo) {
        Curso curso = buscarPorId(id);

        if (arquivo == null || arquivo.isEmpty()) {
            throw new RegraNegocioException("Selecione uma imagem");
        }
        String extensao = TIPOS_PERMITIDOS.get(arquivo.getContentType());
        if (extensao == null) {
            throw new RegraNegocioException("A capa deve ser uma imagem JPG, PNG, WEBP ou GIF");
        }

        // Nome aleatório evita colisão e impede caminhos maliciosos no nome original
        String nomeArquivo = UUID.randomUUID() + extensao;
        try (InputStream entrada = arquivo.getInputStream()) {
            Path pasta = pasta();
            Files.createDirectories(pasta);
            Files.copy(entrada, pasta.resolve(nomeArquivo), StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new RegraNegocioException("Não foi possível salvar a imagem");
        }

        apagarArquivo(curso.getCapaArquivo());
        curso.setCapaArquivo(nomeArquivo);
        return cursoRepository.save(curso);
    }

    @Transactional
    public Curso removerCapa(Long id) {
        Curso curso = buscarPorId(id);
        apagarArquivo(curso.getCapaArquivo());
        curso.setCapaArquivo(null);
        return cursoRepository.save(curso);
    }

    @Transactional(readOnly = true)
    public Path caminhoDaCapa(Long id) {
        Curso curso = cursoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Curso não encontrado"));
        if (curso.getCapaArquivo() == null) {
            throw new RecursoNaoEncontradoException("Este curso não tem capa");
        }
        Path caminho = pasta().resolve(curso.getCapaArquivo());
        if (!Files.exists(caminho)) {
            throw new RecursoNaoEncontradoException("Arquivo da capa não encontrado");
        }
        return caminho;
    }

    private Path pasta() {
        return Paths.get(pastaUpload).toAbsolutePath().normalize();
    }

    private void apagarArquivo(String nomeArquivo) {
        if (nomeArquivo == null) {
            return;
        }
        try {
            Files.deleteIfExists(pasta().resolve(nomeArquivo));
        } catch (IOException e) {
            // Se não conseguir apagar o arquivo antigo, segue sem interromper a operação
        }
    }
}
