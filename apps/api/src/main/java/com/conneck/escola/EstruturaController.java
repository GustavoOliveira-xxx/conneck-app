package com.conneck.escola;

import com.conneck.auth.Sessoes;
import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/escola")
public class EstruturaController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Sessoes sessoes;

    public EstruturaController(Db db, Acesso acesso, Auditoria auditoria, Sessoes sessoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.sessoes = sessoes;
    }

    public record Periodo(@NotBlank(message = "Informe o nome.") @Size(max = 120) String nome,
                          @NotNull(message = "Informe o início.") LocalDate inicio,
                          @NotNull(message = "Informe o fim.") LocalDate fim) {
    }

    public record Curso(@NotBlank(message = "Informe o nome.") @Size(max = 160) String nome,
                       @NotBlank(message = "Informe a etapa.") @Pattern(regexp = "FUNDAMENTAL_I|FUNDAMENTAL_II|MEDIO", message = "Etapa inválida.") String etapa) {
    }

    public record Disciplina(@NotBlank(message = "Informe o nome.") @Size(max = 160) String nome, @Size(max = 120) String area) {
    }

    public record Turma(@NotBlank(message = "Informe o nome.") @Size(max = 120) String nome,
                        @NotBlank(message = "Informe a série.") @Size(max = 60) String serie,
                        @NotNull(message = "Informe o ano letivo.") @Min(2000) @Max(2100) Integer anoLetivo,
                        @NotNull(message = "Selecione o curso.") UUID cursoId,
                        @NotNull(message = "Selecione o período letivo.") UUID periodoId,
                        Boolean ativa) {
    }

    @GetMapping("/periodos")
    public List<Map<String, Object>> periodos() {
        acesso.escolar();
        return db.lista("select * from periodo_letivo order by inicio desc");
    }

    @PostMapping("/periodos")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarPeriodo(@Valid @RequestBody Periodo p) {
        SessaoUsuario g = acesso.gestao();
        if (p.fim().isBefore(p.inicio())) throw ApiException.invalido("O fim deve ser posterior ao início.");
        UUID id = db.inserir("insert into periodo_letivo (escola_id, nome, inicio, fim) values (?, ?, ?, ?)", g.escolaId(), p.nome().trim(), p.inicio(), p.fim());
        auditoria.registrar("CRIAR_PERIODO", "periodo_letivo", id, p.nome());
        return Map.of("id", id);
    }

    @PutMapping("/periodos/{id}")
    public void editarPeriodo(@PathVariable UUID id, @Valid @RequestBody Periodo p) {
        acesso.gestao();
        if (p.fim().isBefore(p.inicio())) throw ApiException.invalido("O fim deve ser posterior ao início.");
        db.exigir(db.exec("update periodo_letivo set nome = ?, inicio = ?, fim = ? where id = ?", p.nome().trim(), p.inicio(), p.fim(), id));
        auditoria.registrar("EDITAR_PERIODO", "periodo_letivo", id, p.nome());
    }

    @DeleteMapping("/periodos/{id}")
    public void excluirPeriodo(@PathVariable UUID id) {
        acesso.gestao();
        db.exigir(db.exec("delete from periodo_letivo where id = ?", id));
        auditoria.registrar("EXCLUIR_PERIODO", "periodo_letivo", id, null);
    }

    @GetMapping("/cursos")
    public List<Map<String, Object>> cursos() {
        acesso.escolar();
        return db.lista("select * from curso order by nome");
    }

    @PostMapping("/cursos")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarCurso(@Valid @RequestBody Curso c) {
        SessaoUsuario g = acesso.gestao();
        UUID id = db.inserir("insert into curso (escola_id, nome, etapa) values (?, ?, ?)", g.escolaId(), c.nome().trim(), c.etapa());
        auditoria.registrar("CRIAR_CURSO", "curso", id, c.nome());
        return Map.of("id", id);
    }

    @PutMapping("/cursos/{id}")
    public void editarCurso(@PathVariable UUID id, @Valid @RequestBody Curso c) {
        acesso.gestao();
        db.exigir(db.exec("update curso set nome = ?, etapa = ? where id = ?", c.nome().trim(), c.etapa(), id));
        auditoria.registrar("EDITAR_CURSO", "curso", id, c.nome());
    }

    @DeleteMapping("/cursos/{id}")
    public void excluirCurso(@PathVariable UUID id) {
        acesso.gestao();
        db.exigir(db.exec("delete from curso where id = ?", id));
        auditoria.registrar("EXCLUIR_CURSO", "curso", id, null);
    }

    @GetMapping("/disciplinas")
    public List<Map<String, Object>> disciplinas() {
        acesso.escolar();
        return db.lista("select * from disciplina order by nome");
    }

    @PostMapping("/disciplinas")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarDisciplina(@Valid @RequestBody Disciplina d) {
        SessaoUsuario g = acesso.gestao();
        UUID id = db.inserir("insert into disciplina (escola_id, nome, area) values (?, ?, ?)", g.escolaId(), d.nome().trim(), d.area());
        auditoria.registrar("CRIAR_DISCIPLINA", "disciplina", id, d.nome());
        return Map.of("id", id);
    }

    @PutMapping("/disciplinas/{id}")
    public void editarDisciplina(@PathVariable UUID id, @Valid @RequestBody Disciplina d) {
        acesso.gestao();
        db.exigir(db.exec("update disciplina set nome = ?, area = ? where id = ?", d.nome().trim(), d.area(), id));
        auditoria.registrar("EDITAR_DISCIPLINA", "disciplina", id, d.nome());
    }

    @DeleteMapping("/disciplinas/{id}")
    public void excluirDisciplina(@PathVariable UUID id) {
        acesso.gestao();
        db.exigir(db.exec("delete from disciplina where id = ?", id));
        auditoria.registrar("EXCLUIR_DISCIPLINA", "disciplina", id, null);
    }

    @GetMapping("/turmas")
    public List<Map<String, Object>> turmas() {
        SessaoUsuario u = acesso.escolar();
        String filtro = switch (u.papel()) {
            case PROFESSOR -> " where exists (select 1 from turma_disciplina td where td.turma_id = t.id and td.professor_id = ?)";
            case ALUNO -> " where exists (select 1 from matricula m where m.turma_id = t.id and m.aluno_id = ? and m.status = 'ATIVA')";
            default -> " where ?::uuid is null or true";
        };
        return db.lista("""
                select t.*, c.nome as curso_nome, c.etapa, p.nome as periodo_nome,
                       (select count(*) from matricula m where m.turma_id = t.id and m.status = 'ATIVA') as alunos
                from turma t join curso c on c.id = t.curso_id join periodo_letivo p on p.id = t.periodo_id""" + filtro + " order by t.ano_letivo desc, t.nome",
                u.papel() == Papel.PROFESSOR || u.papel() == Papel.ALUNO ? u.id() : null);
    }

    @PostMapping("/turmas")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarTurma(@Valid @RequestBody Turma t) {
        SessaoUsuario g = acesso.gestao();
        UUID id = db.inserir("insert into turma (escola_id, curso_id, periodo_id, nome, serie, ano_letivo) values (?, ?, ?, ?, ?, ?)",
                g.escolaId(), t.cursoId(), t.periodoId(), t.nome().trim(), t.serie().trim(), t.anoLetivo());
        auditoria.registrar("CRIAR_TURMA", "turma", id, t.nome());
        return Map.of("id", id);
    }

    @PutMapping("/turmas/{id}")
    public void editarTurma(@PathVariable UUID id, @Valid @RequestBody Turma t) {
        acesso.gestao();
        db.exigir(db.exec("update turma set curso_id = ?, periodo_id = ?, nome = ?, serie = ?, ano_letivo = ?, ativa = ? where id = ?",
                t.cursoId(), t.periodoId(), t.nome().trim(), t.serie().trim(), t.anoLetivo(), t.ativa() == null || t.ativa(), id));
        auditoria.registrar("EDITAR_TURMA", "turma", id, t.nome());
    }

    @GetMapping("/turmas/{id}")
    public Map<String, Object> turma(@PathVariable UUID id) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() == Papel.ALUNO && !acesso.alunoDaTurma(u.id(), id)) throw ApiException.negado();
        if (u.papel() == Papel.PROFESSOR && !db.existe("select 1 from turma_disciplina where turma_id = ? and professor_id = ?", id, u.id()))
            throw ApiException.negado();
        Map<String, Object> t = db.um("select t.*, c.nome as curso_nome, c.etapa, p.nome as periodo_nome from turma t join curso c on c.id = t.curso_id join periodo_letivo p on p.id = t.periodo_id where t.id = ?", id);
        t.put("disciplinas", db.lista("""
                select td.id, td.disciplina_id, d.nome as disciplina_nome, td.professor_id, u.nome as professor_nome
                from turma_disciplina td join disciplina d on d.id = td.disciplina_id left join usuario u on u.id = td.professor_id
                where td.turma_id = ? order by d.nome""", id));
        if (u.papel() != Papel.ALUNO) t.put("alunos", db.lista("""
                select m.id as matricula_id, u.id, u.nome, u.email, u.identificador, m.inicio from matricula m join usuario u on u.id = m.aluno_id
                where m.turma_id = ? and m.status = 'ATIVA' order by u.nome""", id));
        return t;
    }

    public record Vinculo(@NotNull(message = "Selecione a disciplina.") UUID disciplinaId, UUID professorId) {
    }

    @PostMapping("/turmas/{id}/disciplinas")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> vincular(@PathVariable UUID id, @Valid @RequestBody Vinculo v) {
        SessaoUsuario g = acesso.gestao();
        validarProfessor(v.professorId());
        UUID novo = db.inserir("insert into turma_disciplina (escola_id, turma_id, disciplina_id, professor_id) values (?, ?, ?, ?)",
                g.escolaId(), id, v.disciplinaId(), v.professorId());
        auditoria.registrar("VINCULAR_DISCIPLINA", "turma_disciplina", novo, null);
        return Map.of("id", novo);
    }

    private void validarProfessor(UUID professorId) {
        if (professorId != null && !db.existe("select 1 from usuario where id = ? and escola_id = (select app_escola()) and papel = 'PROFESSOR'", professorId))
            throw ApiException.invalido("Professor inválido.");
    }

    public record Professor(UUID professorId) {
    }

    @PutMapping("/vinculos/{id}")
    public void professor(@PathVariable UUID id, @RequestBody Professor p) {
        acesso.gestao();
        validarProfessor(p.professorId());
        db.exigir(db.exec("update turma_disciplina set professor_id = ? where id = ?", p.professorId(), id));
        auditoria.registrar("VINCULAR_PROFESSOR", "turma_disciplina", id, String.valueOf(p.professorId()));
    }

    @DeleteMapping("/vinculos/{id}")
    public void desvincular(@PathVariable UUID id) {
        acesso.gestao();
        db.exigir(db.exec("delete from turma_disciplina where id = ?", id));
        auditoria.registrar("DESVINCULAR_DISCIPLINA", "turma_disciplina", id, null);
    }

    @GetMapping("/vinculos")
    public List<Map<String, Object>> vinculos() {
        SessaoUsuario u = acesso.escolar();
        String filtro = switch (u.papel()) {
            case PROFESSOR -> "td.professor_id = ?";
            case ALUNO -> "exists (select 1 from matricula m where m.turma_id = td.turma_id and m.aluno_id = ? and m.status = 'ATIVA')";
            default -> "(?::uuid is null or true)";
        };
        return db.lista("""
                select td.id, td.turma_id, t.nome as turma_nome, td.disciplina_id, d.nome as disciplina_nome, td.professor_id, p.nome as professor_nome
                from turma_disciplina td join turma t on t.id = td.turma_id join disciplina d on d.id = td.disciplina_id
                left join usuario p on p.id = td.professor_id where t.ativa and""" + " " + filtro + " order by t.nome, d.nome",
                u.papel() == Papel.PROFESSOR || u.papel() == Papel.ALUNO ? u.id() : null);
    }

    public record Matricula(@NotNull(message = "Selecione o aluno.") UUID alunoId, @NotNull(message = "Selecione a turma.") UUID turmaId) {
    }

    @PostMapping("/matriculas")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> matricular(@Valid @RequestBody Matricula m) {
        SessaoUsuario g = acesso.gestao();
        db.um("select id from usuario where id = ? and escola_id = ? and papel = 'ALUNO'", m.alunoId(), g.escolaId());
        db.um("select id from turma where id = ? and ativa", m.turmaId());
        if (acesso.turmaDoAluno(m.alunoId()) != null) throw ApiException.invalido("O aluno já possui matrícula ativa. Use a transferência.");
        UUID id = db.inserir("insert into matricula (escola_id, aluno_id, turma_id) values (?, ?, ?)", g.escolaId(), m.alunoId(), m.turmaId());
        auditoria.registrar("MATRICULAR", "matricula", id, null);
        return Map.of("id", id);
    }

    @GetMapping("/matriculas")
    public List<Map<String, Object>> historicoMatriculas(@RequestParam UUID alunoId) {
        acesso.gestao();
        return db.lista("select m.*, t.nome as turma_nome from matricula m join turma t on t.id = m.turma_id where m.aluno_id = ? order by m.inicio desc", alunoId);
    }

    public record Transferencia(@NotNull(message = "Selecione a turma de destino.") UUID turmaId, @Size(max = 1000) String motivo) {
    }

    @PostMapping("/matriculas/{id}/transferir")
    @Transactional
    public Map<String, Object> transferir(@PathVariable UUID id, @Valid @RequestBody Transferencia t) {
        SessaoUsuario g = acesso.gestao();
        Map<String, Object> m = db.um("select * from matricula where id = ? and status = 'ATIVA'", id);
        if (t.turmaId().equals(m.get("turma_id"))) throw ApiException.invalido("Selecione uma turma diferente da atual.");
        db.um("select id from turma where id = ? and ativa", t.turmaId());
        db.exec("update matricula set status = 'TRANSFERIDA', fim = current_date, motivo = ? where id = ?", t.motivo(), id);
        UUID nova = db.inserir("insert into matricula (escola_id, aluno_id, turma_id) values (?, ?, ?)", g.escolaId(), m.get("aluno_id"), t.turmaId());
        auditoria.registrar("TRANSFERIR_ALUNO", "matricula", nova, t.motivo());
        return Map.of("id", nova);
    }

    public record Desligamento(@NotBlank(message = "Informe o motivo.") @Size(max = 1000) String motivo, boolean desativarConta) {
    }

    @PostMapping("/matriculas/{id}/desligar")
    @Transactional
    public void desligar(@PathVariable UUID id, @Valid @RequestBody Desligamento d) {
        acesso.gestao();
        Map<String, Object> m = db.um("select * from matricula where id = ? and status = 'ATIVA'", id);
        db.exec("update matricula set status = 'DESLIGADA', fim = current_date, motivo = ? where id = ?", d.motivo(), id);
        if (d.desativarConta()) {
            db.exec("update usuario set ativo = false where id = ?", m.get("aluno_id"));
            sessoes.revogarTodas((UUID) m.get("aluno_id"));
        }
        auditoria.registrar("DESLIGAR_ALUNO", "matricula", id, d.motivo());
    }
}
