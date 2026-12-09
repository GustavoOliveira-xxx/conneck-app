package com.conneck.pedagogico;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/conhecimento")
public class BaseConhecimentoController {
    private static final String ETAPA = "FUNDAMENTAL_I|FUNDAMENTAL_II|MEDIO";
    private final Db db;
    private final Auditoria auditoria;

    public BaseConhecimentoController(Db db, Auditoria auditoria) {
        this.db = db;
        this.auditoria = auditoria;
    }

    public record Topico(@Size(max = 40) String codigo, @NotBlank(message = "Informe o nome.") @Size(max = 200) String nome,
                         @NotBlank(message = "Informe a área.") @Size(max = 120) String area,
                         @NotBlank @Pattern(regexp = ETAPA, message = "Etapa inválida.") String etapa, @Size(max = 5000) String descricao) {
    }

    @GetMapping("/topicos")
    public List<Map<String, Object>> topicos(@RequestParam(required = false) String busca, @RequestParam(required = false) String etapa) {
        String b = busca == null || busca.isBlank() ? null : "%" + busca.toLowerCase() + "%";
        return db.lista("""
                select * from topico where (?::text is null or lower(nome) like ? or lower(coalesce(codigo, '')) like ? or lower(area) like ?)
                and (?::text is null or etapa = ?) order by area, nome limit 500""", b, b, b, b, etapa, etapa);
    }

    @PostMapping("/topicos")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarTopico(@Valid @RequestBody Topico t) {
        UUID id = db.inserir("insert into topico (codigo, nome, area, etapa, descricao) values (?, ?, ?, ?, ?)",
                vazio(t.codigo()), t.nome().trim(), t.area().trim(), t.etapa(), t.descricao());
        auditoria.registrar("CRIAR_TOPICO", "topico", id, t.nome());
        return Map.of("id", id);
    }

    @PutMapping("/topicos/{id}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void editarTopico(@PathVariable UUID id, @Valid @RequestBody Topico t) {
        db.exigir(db.exec("update topico set codigo = ?, nome = ?, area = ?, etapa = ?, descricao = ? where id = ?",
                vazio(t.codigo()), t.nome().trim(), t.area().trim(), t.etapa(), t.descricao(), id));
        auditoria.registrar("EDITAR_TOPICO", "topico", id, t.nome());
    }

    private static String vazio(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    public record Processo(@NotBlank(message = "Informe o nome.") @Size(max = 200) String nome,
                           @NotBlank @Pattern(regexp = "ETEC|INSTITUTO_FEDERAL|ENEM|VESTIBULAR|BOLSA|OUTRO", message = "Tipo inválido.") String tipo,
                           @NotBlank @Pattern(regexp = ETAPA, message = "Etapa inválida.") String etapaAlvo,
                           @NotBlank(message = "Descreva o processo.") @Size(max = 20000) String descricao,
                           @Size(max = 20000) String requisitos, @Size(max = 20000) String etapas,
                           LocalDate inscricaoInicio, LocalDate inscricaoFim, LocalDate provaData,
                           @NotBlank(message = "Informe o site oficial.") @Pattern(regexp = "^https?://.+", message = "Link inválido.") String siteOficial,
                           boolean ativo) {
    }

    @GetMapping("/processos")
    public List<Map<String, Object>> processos(@RequestParam(required = false) String etapa, @RequestParam(required = false) String tipo) {
        boolean admin = Atual.u().papel() == Papel.ADMIN_CK;
        return db.lista("""
                select p.*, (select count(*) from processo_topico pt where pt.processo_id = p.id and pt.status = 'VALIDADO') as topicos_validados
                from processo_seletivo p where (? or p.ativo) and (?::text is null or p.etapa_alvo = ?) and (?::text is null or p.tipo = ?)
                order by p.inscricao_fim nulls last, p.nome""", admin, etapa, etapa, tipo, tipo);
    }

    @GetMapping("/processos/{id}")
    public Map<String, Object> processo(@PathVariable UUID id) {
        boolean admin = Atual.u().papel() == Papel.ADMIN_CK;
        Map<String, Object> p = db.um("select * from processo_seletivo where id = ? and (? or ativo)", id, admin);
        p.put("topicos", db.lista("""
                select t.id, t.codigo, t.nome, t.area, t.etapa, pt.peso, pt.status from processo_topico pt join topico t on t.id = pt.topico_id
                where pt.processo_id = ? and (? or pt.status = 'VALIDADO') order by pt.peso desc, t.area, t.nome""", id, admin));
        return p;
    }

    @PostMapping("/processos")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarProcesso(@Valid @RequestBody Processo p) {
        validarDatas(p);
        UUID id = db.inserir("""
                        insert into processo_seletivo (nome, tipo, etapa_alvo, descricao, requisitos, etapas, inscricao_inicio, inscricao_fim, prova_data, site_oficial, ativo)
                        values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                p.nome().trim(), p.tipo(), p.etapaAlvo(), p.descricao(), p.requisitos(), p.etapas(), p.inscricaoInicio(), p.inscricaoFim(), p.provaData(), p.siteOficial(), p.ativo());
        auditoria.registrar("CRIAR_PROCESSO", "processo_seletivo", id, p.nome());
        return Map.of("id", id);
    }

    private static void validarDatas(Processo p) {
        if (p.inscricaoInicio() != null && p.inscricaoFim() != null && p.inscricaoFim().isBefore(p.inscricaoInicio()))
            throw ApiException.invalido("O fim das inscrições deve ser posterior ao início.");
    }

    @PutMapping("/processos/{id}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void editarProcesso(@PathVariable UUID id, @Valid @RequestBody Processo p) {
        validarDatas(p);
        db.exigir(db.exec("""
                        update processo_seletivo set nome = ?, tipo = ?, etapa_alvo = ?, descricao = ?, requisitos = ?, etapas = ?, inscricao_inicio = ?,
                        inscricao_fim = ?, prova_data = ?, site_oficial = ?, ativo = ?, atualizado_em = now() where id = ?""",
                p.nome().trim(), p.tipo(), p.etapaAlvo(), p.descricao(), p.requisitos(), p.etapas(), p.inscricaoInicio(), p.inscricaoFim(), p.provaData(), p.siteOficial(), p.ativo(), id));
        auditoria.registrar("EDITAR_PROCESSO", "processo_seletivo", id, p.nome());
    }

    public record Mapeamento(@NotNull(message = "Selecione o tópico.") UUID topicoId, @NotNull @Min(1) @Max(5) Integer peso) {
    }

    @PostMapping("/processos/{id}/topicos")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void propor(@PathVariable UUID id, @Valid @RequestBody Mapeamento m) {
        db.exec("""
                insert into processo_topico (processo_id, topico_id, peso, proposto_por) values (?, ?, ?, ?)
                on conflict (processo_id, topico_id) do update set peso = excluded.peso, status = 'PROPOSTO', proposto_por = excluded.proposto_por, validado_por = null""",
                id, m.topicoId(), m.peso(), Atual.u().id());
        auditoria.registrar("PROPOR_MAPEAMENTO", "processo_topico", id + ":" + m.topicoId(), "peso " + m.peso());
    }

    public record Validacao(@NotBlank String decisao) {
    }

    @PostMapping("/processos/{id}/topicos/{topicoId}/validacao")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @Transactional
    public void validar(@PathVariable UUID id, @PathVariable UUID topicoId, @Valid @RequestBody Validacao v) {
        String status = switch (v.decisao()) {
            case "VALIDAR" -> "VALIDADO";
            case "REJEITAR" -> "REJEITADO";
            default -> throw ApiException.invalido("Decisão inválida.");
        };
        db.exigir(db.exec("update processo_topico set status = ?, validado_por = ? where processo_id = ? and topico_id = ?", status, Atual.u().id(), id, topicoId));
        auditoria.registrar("VALIDAR_MAPEAMENTO", "processo_topico", id + ":" + topicoId, status);
    }

    @DeleteMapping("/processos/{id}/topicos/{topicoId}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void remover(@PathVariable UUID id, @PathVariable UUID topicoId) {
        db.exigir(db.exec("delete from processo_topico where processo_id = ? and topico_id = ?", id, topicoId));
        auditoria.registrar("REMOVER_MAPEAMENTO", "processo_topico", id + ":" + topicoId, null);
    }

    public record Recurso(@NotNull(message = "Selecione o tópico.") UUID topicoId, @NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                          @NotBlank @Pattern(regexp = "^https?://.+", message = "Link inválido.") String url,
                          @NotBlank @Pattern(regexp = "VIDEO|TEXTO|EXERCICIO|CURSO", message = "Tipo inválido.") String tipo,
                          @NotBlank(message = "Informe a fonte.") @Size(max = 160) String fonte, boolean validado) {
    }

    @GetMapping("/recursos")
    public List<Map<String, Object>> recursos(@RequestParam(required = false) UUID topicoId) {
        boolean admin = Atual.u().papel() == Papel.ADMIN_CK;
        return db.lista("""
                select r.*, t.nome as topico_nome, t.area from recurso_educacional r join topico t on t.id = r.topico_id
                where (? or r.validado) and (?::uuid is null or r.topico_id = ?) order by t.area, t.nome, r.titulo limit 500""", admin, topicoId, topicoId);
    }

    @PostMapping("/recursos")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criarRecurso(@Valid @RequestBody Recurso r) {
        UUID id = db.inserir("insert into recurso_educacional (topico_id, titulo, url, tipo, fonte, validado) values (?, ?, ?, ?, ?, ?)",
                r.topicoId(), r.titulo().trim(), r.url(), r.tipo(), r.fonte().trim(), r.validado());
        auditoria.registrar("CRIAR_RECURSO", "recurso_educacional", id, r.titulo());
        return Map.of("id", id);
    }

    @PutMapping("/recursos/{id}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void editarRecurso(@PathVariable UUID id, @Valid @RequestBody Recurso r) {
        db.exigir(db.exec("update recurso_educacional set topico_id = ?, titulo = ?, url = ?, tipo = ?, fonte = ?, validado = ? where id = ?",
                r.topicoId(), r.titulo().trim(), r.url(), r.tipo(), r.fonte().trim(), r.validado(), id));
        auditoria.registrar("EDITAR_RECURSO", "recurso_educacional", id, r.titulo());
    }

    @DeleteMapping("/recursos/{id}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void excluirRecurso(@PathVariable UUID id) {
        db.exigir(db.exec("delete from recurso_educacional where id = ?", id));
    }
}
