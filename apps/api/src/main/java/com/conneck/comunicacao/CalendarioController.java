package com.conneck.comunicacao;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
public class CalendarioController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public CalendarioController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    @GetMapping("/api/calendario")
    public List<Map<String, Object>> calendario(@RequestParam LocalDate de, @RequestParam LocalDate ate) {
        SessaoUsuario u = Atual.u();
        if (ate.isBefore(de) || de.plusDays(120).isBefore(ate)) throw ApiException.invalido("Intervalo inválido (máximo de 120 dias).");
        Timestamp ini = Timestamp.from(de.atStartOfDay().toInstant(ZoneOffset.UTC).minusSeconds(86400));
        Timestamp fim = Timestamp.from(ate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC).plusSeconds(86400));
        List<Map<String, Object>> itens = new ArrayList<>();
        if (u.escolaId() != null) {
            String filtroTurma = switch (u.papel()) {
                case ALUNO -> "(e.turma_id is null or e.turma_id in (select turma_id from matricula where aluno_id = ? and status = 'ATIVA'))";
                case PROFESSOR -> "(e.turma_id is null or e.turma_id in (select turma_id from turma_disciplina where professor_id = ?))";
                default -> "(?::uuid is not null)";
            };
            itens.addAll(db.lista("""
                    select 'EVENTO' as origem, e.id, e.titulo, e.tipo, e.inicio, e.fim, e.descricao, t.nome as turma_nome, null as link
                    from evento_calendario e left join turma t on t.id = e.turma_id
                    where e.inicio < ? and coalesce(e.fim, e.inicio) >= ? and""" + " " + filtroTurma, fim, ini, u.id()));
            String filtroAtividade = switch (u.papel()) {
                case ALUNO -> "td.turma_id in (select turma_id from matricula where aluno_id = ? and status = 'ATIVA')";
                case PROFESSOR -> "a.professor_id = ?";
                default -> "(?::uuid is not null)";
            };
            itens.addAll(db.lista("""
                    select 'ATIVIDADE' as origem, a.id, a.titulo || ' (' || d.nome || ')' as titulo, a.tipo, a.prazo as inicio, null as fim,
                           null as descricao, t.nome as turma_nome, '/atividades/' || a.id as link
                    from atividade a join turma_disciplina td on td.id = a.turma_disciplina_id join turma t on t.id = td.turma_id
                    join disciplina d on d.id = td.disciplina_id where a.prazo between ? and ? and""" + " " + filtroAtividade, ini, fim, u.id()));
        }
        itens.addAll(db.lista("""
                select 'PESSOAL' as origem, id, titulo, case when concluido then 'CONCLUIDO' else 'PESSOAL' end as tipo, inicio, fim, null as descricao,
                       null as turma_nome, null as link
                from compromisso_pessoal where usuario_id = ? and inicio between ? and ?""", u.id(), ini, fim));
        itens.addAll(db.lista("""
                select 'PROCESSO' as origem, p.id, 'Fim das inscrições: ' || p.nome as titulo, 'INSCRICAO' as tipo,
                       p.inscricao_fim::timestamptz as inicio, null as fim, null as descricao, null as turma_nome, '/oportunidades-academicas/' || p.id as link
                from objetivo o join processo_seletivo p on p.id = o.processo_id
                where o.usuario_id = ? and p.inscricao_fim between ?::date and ?::date
                union all
                select 'PROCESSO', p.id, 'Prova: ' || p.nome, 'PROVA', p.prova_data::timestamptz, null, null, null, '/oportunidades-academicas/' || p.id
                from objetivo o join processo_seletivo p on p.id = o.processo_id
                where o.usuario_id = ? and p.prova_data between ?::date and ?::date""", u.id(), ini, fim, u.id(), ini, fim));
        itens.addAll(db.lista("""
                select 'ESTUDO' as origem, pi.id, 'Estudar: ' || tp.nome as titulo, pi.status as tipo, pi.data::timestamptz as inicio, null as fim,
                       pi.minutos || ' min' as descricao, null as turma_nome, '/plano-de-estudos' as link
                from plano_item pi join topico tp on tp.id = pi.topico_id where pi.usuario_id = ? and pi.data between ?::date and ?::date""", u.id(), ini, fim));
        itens.sort((a, b) -> String.valueOf(a.get("inicio")).compareTo(String.valueOf(b.get("inicio"))));
        return itens;
    }

    public record Evento(@NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                         @Size(max = 5000) String descricao,
                         @NotBlank @Pattern(regexp = "AULA|PROVA|FERIADO|RECESSO|EVENTO|REUNIAO", message = "Tipo inválido.") String tipo,
                         @NotNull(message = "Informe o início.") Instant inicio, Instant fim, UUID turmaId) {
    }

    @PostMapping("/api/eventos")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criarEvento(@Valid @RequestBody Evento e) {
        SessaoUsuario u = acesso.escolar();
        if (!u.eh(Papel.GESTOR, Papel.SECRETARIA)) {
            if (u.papel() != Papel.PROFESSOR || e.turmaId() == null || !"PROVA".equals(e.tipo())
                    || !db.existe("select 1 from turma_disciplina where turma_id = ? and professor_id = ?", e.turmaId(), u.id()))
                throw ApiException.negado();
        }
        if (e.fim() != null && e.fim().isBefore(e.inicio())) throw ApiException.invalido("O fim deve ser posterior ao início.");
        UUID id = db.inserir("insert into evento_calendario (escola_id, turma_id, titulo, descricao, tipo, inicio, fim) values (?, ?, ?, ?, ?, ?, ?)",
                u.escolaId(), e.turmaId(), e.titulo().trim(), e.descricao(), e.tipo(), Timestamp.from(e.inicio()), e.fim() == null ? null : Timestamp.from(e.fim()));
        List<UUID> alvo = e.turmaId() != null ? notificacoes.alunosDaTurma(e.turmaId())
                : db.lista("select id from usuario where escola_id = ? and ativo and id <> ?", u.escolaId(), u.id()).stream().map(r -> (UUID) r.get("id")).toList();
        notificacoes.criarParaTodos(alvo, "CALENDARIO", "Calendário: " + e.titulo(), "/calendario");
        auditoria.registrar("CRIAR_EVENTO", "evento_calendario", id, e.titulo());
        return Map.of("id", id);
    }

    @DeleteMapping("/api/eventos/{id}")
    public void excluirEvento(@PathVariable UUID id) {
        acesso.gestao();
        db.exigir(db.exec("delete from evento_calendario where id = ?", id));
        auditoria.registrar("EXCLUIR_EVENTO", "evento_calendario", id, null);
    }

    public record Compromisso(@NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                              @NotNull(message = "Informe o início.") Instant inicio, Instant fim, boolean concluido) {
    }

    @GetMapping("/api/agenda")
    public List<Map<String, Object>> agenda() {
        return db.lista("select * from compromisso_pessoal where usuario_id = ? and inicio > now() - interval '30 days' order by inicio", Atual.u().id());
    }

    @PostMapping("/api/agenda")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarCompromisso(@Valid @RequestBody Compromisso c) {
        return Map.of("id", db.inserir("insert into compromisso_pessoal (usuario_id, titulo, inicio, fim, concluido) values (?, ?, ?, ?, ?)",
                Atual.u().id(), c.titulo().trim(), Timestamp.from(c.inicio()), c.fim() == null ? null : Timestamp.from(c.fim()), c.concluido()));
    }

    @PutMapping("/api/agenda/{id}")
    public void editarCompromisso(@PathVariable UUID id, @Valid @RequestBody Compromisso c) {
        db.exigir(db.exec("update compromisso_pessoal set titulo = ?, inicio = ?, fim = ?, concluido = ? where id = ? and usuario_id = ?",
                c.titulo().trim(), Timestamp.from(c.inicio()), c.fim() == null ? null : Timestamp.from(c.fim()), c.concluido(), id, Atual.u().id()));
    }

    @DeleteMapping("/api/agenda/{id}")
    public void excluirCompromisso(@PathVariable UUID id) {
        db.exigir(db.exec("delete from compromisso_pessoal where id = ? and usuario_id = ?", id, Atual.u().id()));
    }
}
