package com.conneck.comunicacao;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/duvidas")
public class DuvidaController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public DuvidaController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam(required = false) UUID turmaDisciplinaId) {
        SessaoUsuario u = acesso.escolar();
        if (turmaDisciplinaId != null) acesso.podeVer(turmaDisciplinaId);
        String filtro = switch (u.papel()) {
            case ALUNO -> "d.aluno_id = ?";
            case PROFESSOR -> "td.professor_id = ?";
            default -> "(?::uuid is not null)";
        };
        return db.lista("""
                select d.*, a.nome as aluno_nome, r.nome as respondida_por_nome, di.nome as disciplina_nome, t.nome as turma_nome
                from duvida d join usuario a on a.id = d.aluno_id left join usuario r on r.id = d.respondida_por
                join turma_disciplina td on td.id = d.turma_disciplina_id join disciplina di on di.id = td.disciplina_id join turma t on t.id = td.turma_id
                where""" + " " + filtro + " and (?::uuid is null or d.turma_disciplina_id = ?) order by d.resposta is not null, d.criada_em desc",
                u.id(), turmaDisciplinaId, turmaDisciplinaId);
    }

    public record Pergunta(@NotNull(message = "Selecione a disciplina.") UUID turmaDisciplinaId,
                           @NotBlank(message = "Escreva sua dúvida.") @Size(max = 5000) String pergunta) {
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> perguntar(@Valid @RequestBody Pergunta p) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.ALUNO) throw ApiException.negado();
        Map<String, Object> td = acesso.podeVer(p.turmaDisciplinaId());
        UUID id = db.inserir("insert into duvida (escola_id, turma_disciplina_id, aluno_id, pergunta) values (?, ?, ?, ?)",
                u.escolaId(), p.turmaDisciplinaId(), u.id(), p.pergunta());
        if (td.get("professor_id") != null)
            notificacoes.criar((UUID) td.get("professor_id"), "DUVIDA", "Nova dúvida em " + td.get("disciplina_nome"), "/duvidas", null);
        return Map.of("id", id);
    }

    public record Resposta(@NotBlank(message = "Escreva a resposta.") @Size(max = 10000) String resposta) {
    }

    @PostMapping("/{id}/resposta")
    @Transactional
    public void responder(@PathVariable UUID id, @Valid @RequestBody Resposta r) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> d = db.um("select * from duvida where id = ?", id);
        acesso.podeEnsinar((UUID) d.get("turma_disciplina_id"));
        db.exec("update duvida set resposta = ?, respondida_por = ?, respondida_em = now() where id = ?", r.resposta(), u.id(), id);
        notificacoes.criar((UUID) d.get("aluno_id"), "DUVIDA", "Sua dúvida foi respondida", "/duvidas", null);
        auditoria.registrar("RESPONDER_DUVIDA", "duvida", id, null);
    }
}
