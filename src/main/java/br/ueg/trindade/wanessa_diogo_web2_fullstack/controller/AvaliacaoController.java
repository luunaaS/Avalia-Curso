package br.ueg.trindade.wanessa_diogo_web2_fullstack.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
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

import br.ueg.trindade.wanessa_diogo_web2_fullstack.dto.AvaliacaoRequest;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.service.AvaliacaoService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/avaliacoes")
@CrossOrigin(origins = "http://localhost:5173")
public class AvaliacaoController {

    @Autowired
    private AvaliacaoService avaliacaoService;

    // GET /api/avaliacoes ou /api/avaliacoes?cursoId=1
    @GetMapping
    public List<Avaliacao> listar(@RequestParam(required = false) Long cursoId) {
        return avaliacaoService.listar(cursoId);
    }

    @GetMapping("/{id}")
    public Avaliacao buscar(@PathVariable Long id) {
        return avaliacaoService.buscarPorId(id);
    }

    // O autor da avaliação é o usuário do token (authentication.getName() = username)
    @PostMapping
    public Avaliacao criar(@Valid @RequestBody AvaliacaoRequest dados, Authentication authentication) {
        return avaliacaoService.criar(dados, authentication.getName());
    }

    @PutMapping("/{id}")
    public Avaliacao atualizar(@PathVariable Long id, @Valid @RequestBody AvaliacaoRequest dados,
            Authentication authentication) {
        return avaliacaoService.atualizar(id, dados, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id, Authentication authentication) {
        boolean ehAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        avaliacaoService.excluir(id, authentication.getName(), ehAdmin);
    }
}
