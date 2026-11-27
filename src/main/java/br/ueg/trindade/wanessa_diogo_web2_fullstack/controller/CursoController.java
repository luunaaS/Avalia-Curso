package br.ueg.trindade.wanessa_diogo_web2_fullstack.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Curso;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.service.CursoService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/cursos")
@CrossOrigin(origins = "http://localhost:5173")
public class CursoController {

    @Autowired
    private CursoService cursoService;

    // Qualquer usuário logado pode ver os cursos
    @GetMapping
    public List<Curso> listar() {
        return cursoService.listarTodos();
    }

    @GetMapping("/{id}")
    public Curso buscar(@PathVariable Long id) {
        return cursoService.buscarPorId(id);
    }

    // Só o ADMIN cadastra, edita e exclui cursos
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Curso criar(@Valid @RequestBody Curso curso) {
        return cursoService.criar(curso);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Curso atualizar(@PathVariable Long id, @Valid @RequestBody Curso curso) {
        return cursoService.atualizar(id, curso);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void excluir(@PathVariable Long id) {
        cursoService.excluir(id);
    }

    // Upload da capa: POST /api/cursos/{id}/capa com o campo "arquivo" (multipart/form-data)
    @PostMapping(value = "/{id}/capa", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public Curso enviarCapa(@PathVariable Long id, @RequestParam("arquivo") MultipartFile arquivo) {
        return cursoService.salvarCapa(id, arquivo);
    }

    @DeleteMapping("/{id}/capa")
    @PreAuthorize("hasRole('ADMIN')")
    public Curso removerCapa(@PathVariable Long id) {
        return cursoService.removerCapa(id);
    }

    // Devolve a imagem. É pública (SecurityConfig) para funcionar em <img src="...">
    @GetMapping("/{id}/capa")
    public ResponseEntity<Resource> capa(@PathVariable Long id) throws IOException {
        Path caminho = cursoService.caminhoDaCapa(id);
        String tipo = Files.probeContentType(caminho);
        return ResponseEntity.ok()
                .contentType(tipo != null ? MediaType.parseMediaType(tipo) : MediaType.APPLICATION_OCTET_STREAM)
                .body(new FileSystemResource(caminho));
    }
}
