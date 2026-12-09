package com.conneck.atividade;

import com.conneck.comunicacao.Notificacoes;
import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/atividades")
public class AtividadeController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public AtividadeController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    private static final String BASE = """
            select a.*, td.turma_id, t.nome as turma_nome, d.nome as disciplina_nome, p.nome as professor_nome
            from atividade a join turma_disciplina td on td.id = a.turma_disciplina_id join turma t on t.id = td.turma_id
            join disciplina d on d.id = td.disciplina_id join usuario p on p.id = a.professor_id
            """;

    public record Nova(@NotNull(message = "Selecione a turma e disciplina.") UUID turmaDisciplinaId,
                       @NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                       @Size(max = 20000) String descricao,
                       @NotBlank @Pattern(regexp = "ATIVIDADE|TRABALHO|AVALIACAO", message = "Tipo inválido.") String tipo,
                       Instant prazo,
                       boolean aceitaAtraso,
                       @NotNull @DecimalMin(value = "0.5", message = "Nota máxima inválida.") @DecimalMax(value = "1000", message = "Nota máxima inválida.") BigDecimal notaMaxima) {
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam(required = false) UUID turmaDisciplinaId) {
        SessaoUsuario u = acesso.escolar();
        if (turmaDisciplinaId != null) acesso.podeVer(turmaDisciplinaId);
        return switch (u.papel()) {
            case ALUNO -> db.lista(BASE.replace("select a.*,", "select a.*, e.status as entrega_status, e.nota, e.enviada_em,") + """
                     left join entrega e on e.atividade_id = a.id and e.aluno_id = ?
                     where exists (select 1 from matricula m where m.turma_id = td.turma_id and m.aluno_id = ? and m.status = 'ATIVA')
                     and (?::uuid is null or a.turma_disciplina_id = ?) order by a.prazo nulls last, a.publicada_em desc""",
                    u.id(), u.id(), turmaDisciplinaId, turmaDisciplinaId);
            case PROFESSOR -> db.lista(BASE.replace("select a.*,", "select a.*, (select count(*) from entrega e where e.atividade_id = a.id) as entregas, (select count(*) from entrega e where e.atividade_id = a.id and e.status in ('ENVIADA','ATRASADA')) as a_corrigir,") + """
                     where a.professor_id = ? and (?::uuid is null or a.turma_disciplina_id = ?) order by a.publicada_em desc""",
                    u.id(), turmaDisciplinaId, turmaDisciplinaId);
            default -> db.lista(BASE.replace("select a.*,", "select a.*, (select count(*) from entrega e where e.atividade_id = a.id) as entregas,") + """
                     where (?::uuid is null or a.turma_disciplina_id = ?) order by a.publicada_em desc limit 300""",
                    turmaDisciplinaId, turmaDisciplinaId);
        };
    }

    @GetMapping("/pendentes")
    public List<Map<String, Object>> pendentes() {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.ALUNO) throw ApiException.negado();
        return db.lista(BASE + """
                 left join entrega e on e.atividade_id = a.id and e.aluno_id = ?
                 where exists (select 1 from matricula m where m.turma_id = td.turma_id and m.aluno_id = ? and m.status = 'ATIVA')
                 and (e.id is null or e.status in ('REENVIO_SOLICITADO','RASCUNHO'))
                 and (a.prazo is null or a.prazo > now() or a.aceita_atraso or e.status = 'REENVIO_SOLICITADO')
                 order by a.prazo nulls last""", u.id(), u.id());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criar(@Valid @RequestBody Nova n) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.PROFESSOR) throw ApiException.negado();
        Map<String, Object> td = acesso.podeEnsinar(n.turmaDisciplinaId());
        if (n.prazo() != null && n.prazo().isBefore(Instant.now())) throw ApiException.invalido("O prazo deve ser uma data futura.");
        UUID id = db.inserir("""
                        insert into atividade (escola_id, turma_disciplina_id, professor_id, titulo, descricao, tipo, prazo, aceita_atraso, nota_maxima)
                        values (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                u.escolaId(), n.turmaDisciplinaId(), u.id(), n.titulo().trim(), n.descricao(), n.tipo(),
                n.prazo() == null ? null : Timestamp.from(n.prazo()), n.aceitaAtraso(), n.notaMaxima());
        notificacoes.criarParaTodos(notificacoes.alunosDaTurma((UUID) td.get("turma_id")), "ATIVIDADE",
                "Nova atividade em " + td.get("disciplina_nome") + ": " + n.titulo(), "/atividades/" + id);
        auditoria.registrar("PUBLICAR_ATIVIDADE", "atividade", id, n.titulo());
        return Map.of("id", id);
    }

    private Map<String, Object> atividade(UUID id) {
        Map<String, Object> a = db.um(BASE + " where a.id = ?", id);
        acesso.podeVer((UUID) a.get("turma_disciplina_id"));
        return a;
    }

    @GetMapping("/{id}")
    public Map<String, Object> detalhe(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> a = atividade(id);
        if (u.papel() == Papel.ALUNO) {
            a.put("minha_entrega", db.talvez("select * from entrega where atividade_id = ? and aluno_id = ?", id, u.id()).orElse(null));
        } else {
            a.put("entregas", db.lista("""
                    select u.id as aluno_id, u.nome as aluno_nome, e.id, e.status, e.enviada_em, e.nota, e.devolutiva, e.texto, e.tentativas
                    from matricula m join usuario u on u.id = m.aluno_id
                    left join entrega e on e.atividade_id = ? and e.aluno_id = u.id
                    where m.turma_id = ? and m.status = 'ATIVA' order by u.nome""", id, a.get("turma_id")));
        }
        return a;
    }

    public record Prazo(Instant prazo, boolean aceitaAtraso) {
    }

    @PutMapping("/{id}/prazo")
    @Transactional
    public void prazo(@PathVariable UUID id, @RequestBody Prazo p) {
        Map<String, Object> a = atividade(id);
        acesso.podeEnsinar((UUID) a.get("turma_disciplina_id"));
        db.exec("update atividade set prazo = ?, aceita_atraso = ? where id = ?", p.prazo() == null ? null : Timestamp.from(p.prazo()), p.aceitaAtraso(), id);
        notificacoes.criarParaTodos(notificacoes.alunosDaTurma((UUID) a.get("turma_id")), "PRAZO", "Prazo atualizado: " + a.get("titulo"), "/atividades/" + id);
        auditoria.registrar("ALTERAR_PRAZO", "atividade", id, String.valueOf(p.prazo()));
    }

    public record Envio(@Size(max = 50000) String texto) {
    }

    @PostMapping("/{id}/entrega")
    @Transactional
    public Map<String, Object> entregar(@PathVariable UUID id, @RequestBody Envio e) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.ALUNO) throw ApiException.negado();
        Map<String, Object> a = atividade(id);
        Map<String, Object> atual = db.talvez("select * from entrega where atividade_id = ? and aluno_id = ? for update", id, u.id()).orElse(null);
        boolean atrasada = a.get("prazo") != null && ((Instant) a.get("prazo")).isBefore(Instant.now());
        boolean reenvio = atual != null && "REENVIO_SOLICITADO".equals(atual.get("status"));
        boolean aberta = atual != null && (reenvio || "RASCUNHO".equals(atual.get("status")));
        if (atual != null && !aberta) throw ApiException.invalido("Entrega já realizada. Aguarde a correção ou um pedido de reenvio.");
        if (atrasada && !reenvio && !Boolean.TRUE.equals(a.get("aceita_atraso"))) throw ApiException.invalido("O prazo desta atividade terminou.");
        boolean temAnexo = atual != null && db.existe("select 1 from anexo where dono_tipo = 'ENTREGA' and dono_id = ?", atual.get("id"));
        if ((e.texto() == null || e.texto().isBlank()) && !temAnexo) throw ApiException.invalido("Escreva a resposta ou anexe um arquivo.");
        String status = atrasada && !reenvio ? "ATRASADA" : "ENVIADA";
        UUID entregaId;
        if (atual == null) {
            entregaId = db.inserir("insert into entrega (escola_id, atividade_id, aluno_id, texto, enviada_em, status) values (?, ?, ?, ?, now(), ?)",
                    u.escolaId(), id, u.id(), e.texto(), status);
        } else {
            entregaId = (UUID) atual.get("id");
            db.exec("update entrega set texto = ?, enviada_em = now(), status = ?, tentativas = tentativas + 1 where id = ?", e.texto(), status, entregaId);
        }
        notificacoes.criar((UUID) a.get("professor_id"), "ENTREGA", u.nome() + " entregou " + a.get("titulo"), "/atividades/" + id, null);
        auditoria.registrar("ENTREGAR_ATIVIDADE", "entrega", entregaId, status);
        return Map.of("id", entregaId, "status", status);
    }

    @PostMapping("/{id}/rascunho")
    @Transactional
    public Map<String, Object> rascunhoParaAnexo(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.ALUNO) throw ApiException.negado();
        atividade(id);
        return db.talvez("select id, status from entrega where atividade_id = ? and aluno_id = ?", id, u.id())
                .orElseGet(() -> Map.of("id", db.inserir("insert into entrega (escola_id, atividade_id, aluno_id, status, tentativas) values (?, ?, ?, 'RASCUNHO', 0)",
                        u.escolaId(), id, u.id()), "status", "RASCUNHO"));
    }

    public record Correcao(@NotNull(message = "Informe a nota.") @DecimalMin(value = "0", message = "Nota inválida.") BigDecimal nota,
                           @Size(max = 20000) String devolutiva) {
    }

    private Map<String, Object> entregaDoProfessor(UUID entregaId) {
        Map<String, Object> e = db.um("select e.*, a.titulo, a.nota_maxima, a.turma_disciplina_id from entrega e join atividade a on a.id = e.atividade_id where e.id = ?", entregaId);
        acesso.podeEnsinar((UUID) e.get("turma_disciplina_id"));
        return e;
    }

    @PutMapping("/entregas/{entregaId}/correcao")
    @Transactional
    public void corrigir(@PathVariable UUID entregaId, @Valid @RequestBody Correcao c) {
        Map<String, Object> e = entregaDoProfessor(entregaId);
        if (e.get("enviada_em") == null) throw ApiException.invalido("Esta entrega ainda não foi enviada.");
        if (c.nota().compareTo((BigDecimal) e.get("nota_maxima")) > 0) throw ApiException.invalido("A nota não pode exceder " + e.get("nota_maxima") + ".");
        db.exec("update entrega set nota = ?, devolutiva = ?, status = 'CORRIGIDA', corrigida_em = now() where id = ?", c.nota(), c.devolutiva(), entregaId);
        notificacoes.criar((UUID) e.get("aluno_id"), "CORRECAO", "Correção disponível: " + e.get("titulo"), "/atividades/" + e.get("atividade_id"), null);
        auditoria.registrar("CORRIGIR_ENTREGA", "entrega", entregaId, c.nota().toPlainString());
    }

    public record PedidoReenvio(@NotBlank(message = "Explique o que deve ser ajustado.") @Size(max = 5000) String devolutiva) {
    }

    @PostMapping("/entregas/{entregaId}/reenvio")
    @Transactional
    public void solicitarReenvio(@PathVariable UUID entregaId, @Valid @RequestBody PedidoReenvio p) {
        Map<String, Object> e = entregaDoProfessor(entregaId);
        db.exec("update entrega set status = 'REENVIO_SOLICITADO', devolutiva = ?, nota = null where id = ?", p.devolutiva(), entregaId);
        notificacoes.criar((UUID) e.get("aluno_id"), "REENVIO", "Reenvio solicitado: " + e.get("titulo"), "/atividades/" + e.get("atividade_id"), null);
        auditoria.registrar("SOLICITAR_REENVIO", "entrega", entregaId, null);
    }

    @GetMapping("/historico")
    public List<Map<String, Object>> historico(@RequestParam(required = false) UUID alunoId) {
        SessaoUsuario u = acesso.escolar();
        UUID alvo = u.papel() == Papel.ALUNO ? u.id() : alunoId;
        if (alvo == null) throw ApiException.invalido("Informe o aluno.");
        if (u.papel() == Papel.PROFESSOR) {
            return db.lista("""
                    select e.*, a.titulo, a.nota_maxima, d.nome as disciplina_nome from entrega e join atividade a on a.id = e.atividade_id
                    join turma_disciplina td on td.id = a.turma_disciplina_id join disciplina d on d.id = td.disciplina_id
                    where e.aluno_id = ? and a.professor_id = ? and e.enviada_em is not null order by e.enviada_em desc""", alvo, u.id());
        }
        return db.lista("""
                select e.*, a.titulo, a.nota_maxima, d.nome as disciplina_nome from entrega e join atividade a on a.id = e.atividade_id
                join turma_disciplina td on td.id = a.turma_disciplina_id join disciplina d on d.id = td.disciplina_id
                where e.aluno_id = ? and e.enviada_em is not null order by e.enviada_em desc""", alvo);
    }
}
