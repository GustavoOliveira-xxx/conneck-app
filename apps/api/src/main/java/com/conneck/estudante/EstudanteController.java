package com.conneck.estudante;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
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
@RequestMapping("/api/estudante")
public class EstudanteController {
    private final Db db;
    private final MotorRecomendacao motor;

    public EstudanteController(Db db, MotorRecomendacao motor) {
        this.db = db;
        this.motor = motor;
    }

    private SessaoUsuario aluno() {
        SessaoUsuario u = Atual.u();
        if (u.papel() != Papel.ALUNO) throw ApiException.negado();
        return u;
    }

    private String etapa(SessaoUsuario u) {
        return db.valor(String.class, "select etapa from usuario where id = ?", u.id()).orElse(u.etapa());
    }

    @GetMapping("/recomendacoes")
    public Map<String, Object> recomendacoes() {
        SessaoUsuario u = aluno();
        String etapa = etapa(u);
        return Map.of("etapa", String.valueOf(etapa), "foco", MotorRecomendacao.foco(etapa), "processos", motor.recomendarProcessos(u.id(), etapa));
    }

    @GetMapping("/objetivos")
    public List<Map<String, Object>> objetivos() {
        SessaoUsuario u = aluno();
        List<Map<String, Object>> r = db.lista("""
                select o.id, o.criado_em, p.id as processo_id, p.nome, p.tipo, p.inscricao_inicio, p.inscricao_fim, p.prova_data, p.site_oficial
                from objetivo o join processo_seletivo p on p.id = o.processo_id where o.usuario_id = ? order by p.prova_data nulls last""", u.id());
        for (Map<String, Object> o : r) {
            List<Map<String, Object>> k = motor.conhecimentos(u.id(), (UUID) o.get("processo_id"));
            o.put("total_topicos", k.size());
            o.put("dominados", k.stream().filter(t -> "DOMINADO".equals(t.get("situacao"))).count());
        }
        return r;
    }

    public record Objetivo(@NotNull(message = "Selecione o processo seletivo.") UUID processoId) {
    }

    @PostMapping("/objetivos")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> definir(@Valid @RequestBody Objetivo o) {
        SessaoUsuario u = aluno();
        db.um("select id from processo_seletivo where id = ? and ativo", o.processoId());
        if (db.contar("select count(*) from objetivo where usuario_id = ?", u.id()) >= 5) throw ApiException.invalido("Você pode acompanhar até 5 objetivos ao mesmo tempo.");
        return Map.of("id", db.inserir("insert into objetivo (usuario_id, processo_id) values (?, ?)", u.id(), o.processoId()));
    }

    @DeleteMapping("/objetivos/{id}")
    public void remover(@PathVariable UUID id) {
        db.exigir(db.exec("delete from objetivo where id = ? and usuario_id = ?", id, aluno().id()));
    }

    @GetMapping("/objetivos/processo/{processoId}/conhecimentos")
    public List<Map<String, Object>> conhecimentos(@PathVariable UUID processoId) {
        return motor.conhecimentos(aluno().id(), processoId);
    }

    public record Avaliacao(@NotNull UUID topicoId, @NotNull @Min(0) @Max(3) Integer nivel) {
    }

    public record Diagnostico(@NotEmpty(message = "Avalie ao menos um conteúdo.") List<@Valid Avaliacao> respostas) {
    }

    @PostMapping("/diagnostico")
    @Transactional
    public void diagnostico(@Valid @RequestBody Diagnostico d) {
        SessaoUsuario u = aluno();
        d.respostas().forEach(a -> motor.registrarNivel(u.id(), a.topicoId(), a.nivel(), "DIAGNOSTICO"));
    }

    @GetMapping("/disponibilidade")
    public List<Map<String, Object>> disponibilidade() {
        return db.lista("select dia_semana, minutos from disponibilidade where usuario_id = ? order by dia_semana", aluno().id());
    }

    public record Dia(@NotNull @Min(1) @Max(7) Integer diaSemana, @NotNull @Min(0) @Max(600) Integer minutos) {
    }

    @PutMapping("/disponibilidade")
    @Transactional
    public void salvarDisponibilidade(@RequestBody List<@Valid Dia> dias) {
        SessaoUsuario u = aluno();
        db.exec("delete from disponibilidade where usuario_id = ?", u.id());
        for (Dia d : dias) db.exec("insert into disponibilidade (usuario_id, dia_semana, minutos) values (?, ?, ?) on conflict do nothing", u.id(), d.diaSemana(), d.minutos());
    }

    @GetMapping("/plano")
    public List<Map<String, Object>> plano(@RequestParam(required = false) LocalDate de) {
        SessaoUsuario u = aluno();
        LocalDate inicio = de == null ? LocalDate.now().minusDays(7) : de;
        return db.lista("""
                select pi.*, t.nome as topico_nome, t.area, p.nome as processo_nome,
                       (select json_agg(json_build_object('titulo', r.titulo, 'url', r.url, 'tipo', r.tipo, 'fonte', r.fonte))::text
                        from recurso_educacional r where r.topico_id = pi.topico_id and r.validado) as recursos
                from plano_item pi join topico t on t.id = pi.topico_id left join processo_seletivo p on p.id = pi.processo_id
                where pi.usuario_id = ? and pi.data >= ? order by pi.data, pi.id""", u.id(), inicio);
    }

    @PostMapping("/plano/gerar")
    public Map<String, Object> gerar(@RequestParam(defaultValue = "14") int dias) {
        if (dias < 7 || dias > 28) throw ApiException.invalido("Escolha entre 7 e 28 dias.");
        return Map.of("itens", motor.gerarPlano(aluno().id(), dias));
    }

    public record Progresso(@NotBlank @Pattern(regexp = "CONCLUIDO|PULADO|PENDENTE") String status, @Min(0) @Max(3) Integer nivel) {
    }

    @PutMapping("/plano/{id}")
    @Transactional
    public void progresso(@PathVariable UUID id, @Valid @RequestBody Progresso p) {
        SessaoUsuario u = aluno();
        Map<String, Object> item = db.um("select * from plano_item where id = ? and usuario_id = ?", id, u.id());
        db.exec("update plano_item set status = ? where id = ?", p.status(), id);
        if ("CONCLUIDO".equals(p.status()) && p.nivel() != null) motor.registrarNivel(u.id(), (UUID) item.get("topico_id"), p.nivel(), "ESTUDO");
    }

    @GetMapping("/revisao")
    public List<Map<String, Object>> revisao() {
        return db.lista("""
                select t.id, t.nome, t.area, pr.nivel, pr.revisar_em from progresso_topico pr join topico t on t.id = pr.topico_id
                where pr.usuario_id = ? and (pr.revisar_em <= current_date + 2 or pr.nivel <= 1) order by pr.revisar_em nulls last, pr.nivel""", aluno().id());
    }

    @GetMapping("/progresso")
    public List<Map<String, Object>> progressoGeral() {
        return db.lista("""
                select t.id, t.nome, t.area, pr.nivel, pr.fonte, pr.revisar_em, pr.atualizado_em from progresso_topico pr join topico t on t.id = pr.topico_id
                where pr.usuario_id = ? order by t.area, t.nome""", aluno().id());
    }
}
