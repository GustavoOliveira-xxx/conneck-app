package com.conneck.pedagogico;

import com.conneck.comunicacao.Notificacoes;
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
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/pedagogico")
public class PedagogicoController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public PedagogicoController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    public record Conteudo(@NotNull(message = "Selecione a turma e disciplina.") UUID turmaDisciplinaId,
                           @NotNull(message = "Informe a data.") LocalDate data,
                           @NotBlank(message = "Descreva o conteúdo.") @Size(max = 5000) String descricao,
                           UUID topicoId) {
    }

    @GetMapping("/conteudos")
    public List<Map<String, Object>> conteudos(@RequestParam UUID turmaDisciplinaId) {
        acesso.podeVer(turmaDisciplinaId);
        return db.lista("""
                select c.*, t.nome as topico_nome, t.codigo as topico_codigo from conteudo_aula c left join topico t on t.id = c.topico_id
                where c.turma_disciplina_id = ? order by c.data desc""", turmaDisciplinaId);
    }

    @PostMapping("/conteudos")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> registrar(@Valid @RequestBody Conteudo c) {
        SessaoUsuario u = acesso.escolar();
        acesso.podeEnsinar(c.turmaDisciplinaId());
        if (c.data().isAfter(LocalDate.now())) throw ApiException.invalido("Registre apenas conteúdos já trabalhados.");
        UUID id = db.inserir("insert into conteudo_aula (escola_id, turma_disciplina_id, data, descricao, topico_id, registrado_por) values (?, ?, ?, ?, ?, ?)",
                u.escolaId(), c.turmaDisciplinaId(), c.data(), c.descricao(), c.topicoId(), u.id());
        auditoria.registrar("REGISTRAR_CONTEUDO", "conteudo_aula", id, null);
        return Map.of("id", id);
    }

    @DeleteMapping("/conteudos/{id}")
    public void excluirConteudo(@PathVariable UUID id) {
        Map<String, Object> c = db.um("select turma_disciplina_id from conteudo_aula where id = ?", id);
        acesso.podeEnsinar((UUID) c.get("turma_disciplina_id"));
        db.exec("delete from conteudo_aula where id = ?", id);
    }

    @GetMapping("/ptds")
    public List<Map<String, Object>> ptds(@RequestParam(required = false) UUID turmaDisciplinaId, @RequestParam(required = false) String status) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        if (turmaDisciplinaId != null) acesso.podeVer(turmaDisciplinaId);
        return db.lista("""
                select p.id, p.turma_disciplina_id, p.versao, p.titulo, p.status, p.criado_em, p.analisado_em, p.parecer,
                       a.nome as autor_nome, t.nome as turma_nome, d.nome as disciplina_nome,
                       (select count(*) from ptd_topico pt where pt.ptd_id = p.id) as topicos
                from ptd p join usuario a on a.id = p.autor_id join turma_disciplina td on td.id = p.turma_disciplina_id
                join turma t on t.id = td.turma_id join disciplina d on d.id = td.disciplina_id
                where (?::uuid is null or p.turma_disciplina_id = ?) and (?::text is null or p.status = ?)
                  and (? <> 'PROFESSOR' or td.professor_id = ?)
                order by t.nome, d.nome, p.versao desc""", turmaDisciplinaId, turmaDisciplinaId, status, status, u.papel().name(), u.id());
    }

    @GetMapping("/ptds/{id}")
    public Map<String, Object> ptd(@PathVariable UUID id) {
        Map<String, Object> p = db.um("select p.*, a.nome as autor_nome from ptd p join usuario a on a.id = p.autor_id where p.id = ?", id);
        SessaoUsuario u = acesso.escolar();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        acesso.podeVer((UUID) p.get("turma_disciplina_id"));
        p.put("topicos", db.lista("select t.id, t.codigo, t.nome, t.area from ptd_topico pt join topico t on t.id = pt.topico_id where pt.ptd_id = ? order by t.area, t.nome", id));
        return p;
    }

    public record Ptd(@NotNull(message = "Selecione a turma e disciplina.") UUID turmaDisciplinaId,
                      @NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                      @NotBlank(message = "Descreva o planejamento.") @Size(max = 100000) String conteudo,
                      List<UUID> topicos) {
    }

    private UUID novaVersao(SessaoUsuario u, Ptd p) {
        acesso.podeEnsinar(p.turmaDisciplinaId());
        if (db.existe("select 1 from ptd where turma_disciplina_id = ? and status in ('RASCUNHO','EM_ANALISE')", p.turmaDisciplinaId()))
            throw ApiException.invalido("Já existe uma versão em rascunho ou em análise para esta disciplina.");
        int versao = db.valor(Integer.class, "select coalesce(max(versao), 0) + 1 from ptd where turma_disciplina_id = ?", p.turmaDisciplinaId()).orElse(1);
        UUID id = db.inserir("insert into ptd (escola_id, turma_disciplina_id, versao, titulo, conteudo, autor_id) values (?, ?, ?, ?, ?, ?)",
                u.escolaId(), p.turmaDisciplinaId(), versao, p.titulo().trim(), p.conteudo(), u.id());
        salvarTopicos(u, id, p.topicos());
        auditoria.registrar("CRIAR_PTD", "ptd", id, "versão " + versao);
        return id;
    }

    private void salvarTopicos(SessaoUsuario u, UUID ptdId, List<UUID> topicos) {
        db.exec("delete from ptd_topico where ptd_id = ?", ptdId);
        if (topicos != null) for (UUID t : topicos)
            db.exec("insert into ptd_topico (ptd_id, topico_id, escola_id) values (?, ?, ?) on conflict do nothing", ptdId, t, u.escolaId());
    }

    @PostMapping("/ptds")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criarPtd(@Valid @RequestBody Ptd p) {
        return Map.of("id", novaVersao(acesso.escolar(), p));
    }

    @PostMapping("/ptds/importar")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> importar(@RequestParam UUID turmaDisciplinaId, @RequestParam String titulo, @RequestParam("arquivo") MultipartFile arquivo) throws Exception {
        if (arquivo.getSize() > 2 * 1024 * 1024) throw ApiException.invalido("Arquivo de texto maior que 2 MB.");
        String nome = String.valueOf(arquivo.getOriginalFilename()).toLowerCase();
        if (!(nome.endsWith(".txt") || nome.endsWith(".md") || nome.endsWith(".csv")))
            throw ApiException.invalido("Envie o PTD em texto (.txt, .md ou .csv).");
        String conteudo = new String(arquivo.getBytes(), StandardCharsets.UTF_8);
        List<UUID> topicos = db.lista("select id, codigo from topico where codigo is not null").stream()
                .filter(t -> conteudo.contains((String) t.get("codigo"))).map(t -> (UUID) t.get("id")).toList();
        return Map.of("id", novaVersao(acesso.escolar(), new Ptd(turmaDisciplinaId, titulo, conteudo, topicos)), "topicos_reconhecidos", topicos.size());
    }

    @PutMapping("/ptds/{id}")
    @Transactional
    public void editarPtd(@PathVariable UUID id, @Valid @RequestBody Ptd p) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> atual = db.um("select * from ptd where id = ?", id);
        acesso.podeEnsinar((UUID) atual.get("turma_disciplina_id"));
        if (!List.of("RASCUNHO", "DEVOLVIDO").contains(atual.get("status"))) throw ApiException.invalido("Somente rascunhos ou versões devolvidas podem ser editados.");
        db.exec("update ptd set titulo = ?, conteudo = ?, status = 'RASCUNHO' where id = ?", p.titulo().trim(), p.conteudo(), id);
        salvarTopicos(u, id, p.topicos());
    }

    @PostMapping("/ptds/{id}/enviar")
    @Transactional
    public void enviar(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> p = db.um("select * from ptd where id = ?", id);
        acesso.podeEnsinar((UUID) p.get("turma_disciplina_id"));
        if (!List.of("RASCUNHO", "DEVOLVIDO").contains(p.get("status"))) throw ApiException.invalido("Esta versão já foi enviada.");
        db.exec("update ptd set status = 'EM_ANALISE' where id = ?", id);
        db.lista("select id from usuario where escola_id = ? and papel = 'GESTOR' and ativo", u.escolaId())
                .forEach(g -> notificacoes.criar((UUID) g.get("id"), "PTD", "PTD aguardando validação: " + p.get("titulo"), "/ptds/" + id, null));
        auditoria.registrar("ENVIAR_PTD", "ptd", id, null);
    }

    public record Parecer(@NotBlank String decisao, @Size(max = 5000) String parecer) {
    }

    @PostMapping("/ptds/{id}/analise")
    @Transactional
    public void analisar(@PathVariable UUID id, @Valid @RequestBody Parecer a) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() != Papel.GESTOR) throw ApiException.negado();
        Map<String, Object> p = db.um("select * from ptd where id = ?", id);
        if (!"EM_ANALISE".equals(p.get("status"))) throw ApiException.invalido("Esta versão não está em análise.");
        String status = switch (a.decisao()) {
            case "APROVAR" -> "APROVADO";
            case "DEVOLVER" -> "DEVOLVIDO";
            default -> throw ApiException.invalido("Decisão inválida.");
        };
        if ("DEVOLVIDO".equals(status) && (a.parecer() == null || a.parecer().isBlank())) throw ApiException.invalido("Explique o motivo da devolução.");
        if ("APROVADO".equals(status))
            db.exec("update ptd set status = 'SUBSTITUIDO' where turma_disciplina_id = ? and status = 'APROVADO'", p.get("turma_disciplina_id"));
        db.exec("update ptd set status = ?, parecer = ?, analisado_por = ?, analisado_em = now() where id = ?", status, a.parecer(), u.id(), id);
        notificacoes.criar((UUID) p.get("autor_id"), "PTD", "PTD " + ("APROVADO".equals(status) ? "aprovado" : "devolvido") + ": " + p.get("titulo"), "/ptds/" + id, null);
        auditoria.registrar("ANALISAR_PTD", "ptd", id, status);
    }

    @GetMapping("/progresso")
    public List<Map<String, Object>> progresso(@RequestParam(required = false) UUID turmaId) {
        SessaoUsuario u = acesso.escolar();
        UUID turma = u.papel() == Papel.ALUNO ? acesso.turmaDoAluno(u.id()) : turmaId;
        if (turma == null) return List.of();
        return db.lista("""
                select td.id as turma_disciplina_id, d.nome as disciplina_nome, p.id as ptd_id, p.versao,
                       (select count(*) from ptd_topico pt where pt.ptd_id = p.id) as previstos,
                       (select count(distinct c.topico_id) from conteudo_aula c join ptd_topico pt on pt.topico_id = c.topico_id and pt.ptd_id = p.id
                        where c.turma_disciplina_id = td.id) as trabalhados,
                       (select count(*) from conteudo_aula c where c.turma_disciplina_id = td.id) as aulas_registradas
                from turma_disciplina td join disciplina d on d.id = td.disciplina_id
                left join ptd p on p.turma_disciplina_id = td.id and p.status = 'APROVADO'
                where td.turma_id = ? and (? <> 'PROFESSOR' or td.professor_id = ?) order by d.nome""", turma, u.papel().name(), u.id());
    }
}
