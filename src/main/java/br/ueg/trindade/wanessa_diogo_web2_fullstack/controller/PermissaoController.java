package br.ueg.trindade.wanessa_diogo_web2_fullstack.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Permissao;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.service.PermissaoService;

@RestController
@RequestMapping("/api/permissoes")
@CrossOrigin(origins = "http://localhost:5173")
public class PermissaoController {

    @Autowired
    private PermissaoService permissaoService;

    @GetMapping
    public List<Permissao> listar() {
        return permissaoService.listar();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Permissao criar(@RequestBody Permissao permissao) {
        return permissaoService.criar(permissao);
    }
}
