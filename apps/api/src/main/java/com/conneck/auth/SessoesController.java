package com.conneck.auth;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import jakarta.servlet.http.HttpSession;
import org.springframework.session.Session;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessoes")
public class SessoesController {
    private final Sessoes sessoes;
    private final Auditoria auditoria;

    public SessoesController(Sessoes sessoes, Auditoria auditoria) {
        this.sessoes = sessoes;
        this.auditoria = auditoria;
    }

    private static String ref(Session s) {
        return Tokens.hash(s.getId()).substring(0, 24);
    }

    @GetMapping
    public List<Map<String, Object>> listar(HttpSession atual) {
        return sessoes.doUsuario(Atual.u().id()).stream()
                .sorted(Comparator.comparing(Session::getLastAccessedTime).reversed())
                .map(s -> Map.<String, Object>of(
                        "id", ref(s),
                        "criada_em", s.getCreationTime(),
                        "ultimo_acesso", s.getLastAccessedTime(),
                        "agente", String.valueOf(s.<String>getAttribute("conneck.agente")),
                        "atual", s.getId().equals(atual.getId())))
                .toList();
    }

    @DeleteMapping("/{ref}")
    public void revogar(@PathVariable String ref, HttpSession atual) {
        Session alvo = sessoes.doUsuario(Atual.u().id()).stream().filter(s -> ref(s).equals(ref)).findFirst()
                .orElseThrow(ApiException::naoEncontrado);
        sessoes.revogar(alvo.getId());
        auditoria.registrar("REVOGAR_SESSAO", "sessao", ref, null);
    }

    @DeleteMapping
    public void revogarOutras(HttpSession atual) {
        sessoes.doUsuario(Atual.u().id()).stream().filter(s -> !s.getId().equals(atual.getId())).forEach(s -> sessoes.revogar(s.getId()));
        auditoria.registrar("REVOGAR_OUTRAS_SESSOES", "sessao", null, null);
    }
}
