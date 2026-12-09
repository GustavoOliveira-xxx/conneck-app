package com.conneck.comunicacao;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/comunicados")
public class ComunicadoController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public ComunicadoController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    private static final String VISIVEL = """
            (c.turma_id is null and c.turma_disciplina_id is null)
            or c.autor_id = #U#
            or (#PAPEL# in ('GESTOR','SECRETARIA'))
            or (#PAPEL# = 'ALUNO' and exists (select 1 from matricula m where m.aluno_id = #U# and m.status = 'ATIVA'
                and (m.turma_id = c.turma_id or m.turma_id = (select td.turma_id from turma_disciplina td where td.id = c.turma_disciplina_id))))
            or (#PAPEL# = 'PROFESSOR' and exists (select 1 from turma_disciplina td where td.professor_id = #U#
                and (td.turma_id = c.turma_id or td.id = c.turma_disciplina_id)))""";

    private String sql(String base, SessaoUsuario u) {
        return base.replace("%VISIVEL%", VISIVEL).replace("#PAPEL#", "'" + u.papel().name() + "'").replace("#U#", "'" + u.id() + "'::uuid");
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam(required = false) String categoria, @RequestParam(required = false) UUID turmaDisciplinaId) {
        SessaoUsuario u = acesso.escolar();
        return db.lista(sql("""
                select c.id, c.titulo, c.corpo, c.categoria, c.turma_id, c.turma_disciplina_id, c.exige_ciencia, c.publicado_em,
                       a.nome as autor_nome, t.nome as turma_nome, d.nome as disciplina_nome,
                       l.lido_em, l.ciente_em
                from comunicado c join usuario a on a.id = c.autor_id
                left join turma t on t.id = c.turma_id
                left join turma_disciplina td on td.id = c.turma_disciplina_id left join disciplina d on d.id = td.disciplina_id
                left join comunicado_leitura l on l.comunicado_id = c.id and l.usuario_id = #U#
                where (%VISIVEL%) and (?::text is null or c.categoria = ?) and (?::uuid is null or c.turma_disciplina_id = ?)
                order by c.publicado_em desc limit 200""", u), categoria, categoria, turmaDisciplinaId, turmaDisciplinaId);
    }

    public record Novo(@NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                       @NotBlank(message = "Escreva o comunicado.") @Size(max = 20000) String corpo,
                       @NotBlank(message = "Selecione a categoria.") String categoria,
                       UUID turmaId, UUID turmaDisciplinaId, boolean exigeCiencia) {
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> publicar(@Valid @RequestBody Novo n) {
        SessaoUsuario u = acesso.escolar();
        String categoria = n.categoria();
        List<UUID> destinatarios;
        UUID turma = null, td = null;
        if (u.papel() == Papel.PROFESSOR) {
            if (n.turmaDisciplinaId() == null) throw ApiException.invalido("Selecione a turma e disciplina do aviso.");
            Map<String, Object> v = acesso.podeEnsinar(n.turmaDisciplinaId());
            td = n.turmaDisciplinaId();
            categoria = "DISCIPLINA";
            destinatarios = notificacoes.alunosDaTurma((UUID) v.get("turma_id"));
        } else if (u.eh(Papel.GESTOR, Papel.SECRETARIA)) {
            if ("DISCIPLINA".equals(categoria)) throw ApiException.invalido("Categoria inválida.");
            if (n.turmaId() != null) {
                db.um("select id from turma where id = ?", n.turmaId());
                turma = n.turmaId();
                destinatarios = db.lista("""
                        select aluno_id as id from matricula where turma_id = ? and status = 'ATIVA'
                        union select professor_id from turma_disciplina where turma_id = ? and professor_id is not null""", turma, turma)
                        .stream().map(r -> (UUID) r.get("id")).toList();
            } else {
                destinatarios = db.lista("select id from usuario where escola_id = ? and ativo and id <> ?", u.escolaId(), u.id())
                        .stream().map(r -> (UUID) r.get("id")).toList();
            }
        } else throw ApiException.negado();
        UUID id = db.inserir("""
                        insert into comunicado (escola_id, autor_id, titulo, corpo, categoria, turma_id, turma_disciplina_id, exige_ciencia)
                        values (?, ?, ?, ?, ?, ?, ?, ?)""",
                u.escolaId(), u.id(), n.titulo().trim(), n.corpo(), categoria, turma, td, n.exigeCiencia());
        notificacoes.criarParaTodos(destinatarios, "COMUNICADO", n.titulo(), "/comunicados/" + id);
        auditoria.registrar("PUBLICAR_COMUNICADO", "comunicado", id, n.titulo());
        return Map.of("id", id);
    }

    private Map<String, Object> visivel(UUID id, SessaoUsuario u) {
        return db.um(sql("""
                select c.*, a.nome as autor_nome, t.nome as turma_nome from comunicado c join usuario a on a.id = c.autor_id
                left join turma t on t.id = c.turma_id where c.id = ? and (%VISIVEL%)""", u), id);
    }

    @GetMapping("/{id}")
    @Transactional
    public Map<String, Object> abrir(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> c = visivel(id, u);
        db.exec("insert into comunicado_leitura (comunicado_id, usuario_id, escola_id) values (?, ?, ?) on conflict do nothing", id, u.id(), u.escolaId());
        c.putAll(db.um("select lido_em, ciente_em from comunicado_leitura where comunicado_id = ? and usuario_id = ?", id, u.id()));
        boolean podeVerLeituras = u.id().equals(c.get("autor_id")) || u.eh(Papel.GESTOR, Papel.SECRETARIA);
        if (podeVerLeituras) {
            c.put("leituras", db.lista("""
                    select u.nome, u.papel, l.lido_em, l.ciente_em from comunicado_leitura l join usuario u on u.id = l.usuario_id
                    where l.comunicado_id = ? order by l.lido_em""", id));
        }
        return c;
    }

    @PostMapping("/{id}/ciencia")
    @Transactional
    public void ciencia(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> c = visivel(id, u);
        if (!Boolean.TRUE.equals(c.get("exige_ciencia"))) throw ApiException.invalido("Este comunicado não exige confirmação.");
        db.exec("""
                insert into comunicado_leitura (comunicado_id, usuario_id, escola_id, ciente_em) values (?, ?, ?, now())
                on conflict (comunicado_id, usuario_id) do update set ciente_em = coalesce(comunicado_leitura.ciente_em, now())""", id, u.id(), u.escolaId());
        auditoria.registrar("CONFIRMAR_CIENCIA", "comunicado", id, null);
    }
}
