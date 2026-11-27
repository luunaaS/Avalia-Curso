package br.ueg.trindade.wanessa_diogo_web2_fullstack.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.wanessa_diogo_web2_fullstack.model.Permissao;
import br.ueg.trindade.wanessa_diogo_web2_fullstack.repository.PermissaoRepository;

@Service
public class PermissaoService {

    @Autowired
    private PermissaoRepository permissaoRepository;

    @Transactional(readOnly = true)
    public List<Permissao> listar() {
        return permissaoRepository.findAll();
    }

    @Transactional
    public Permissao criar(Permissao permissao) {
        return permissaoRepository.save(permissao);
    }
}
