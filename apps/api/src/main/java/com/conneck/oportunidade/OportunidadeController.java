package com.conneck.oportunidade;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.comunicacao.Notificacoes;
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
@RequestMapping("/api/oportunidades")
public class OportunidadeController {
    private final Db db;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public OportunidadeController(Db db, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    private static final String ORDEM_ETAPA = "case %s when 'FUNDAMENTAL_I' then 1 when 'FUNDAMENTAL_II' then 2 when 'MEDIO' then 3 else 0 end";

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam(required = false) String tipo, @RequestParam(required = false) String modalidade,
                                            @RequestParam(defaultValue = "false") boolean favoritas, @RequestParam(defaultValue = "true") boolean elegiveis) {
        SessaoUsuario u = Atual.u();
        String etapa = u.papel() == Papel.ALUNO ? db.valor(String.class, "select etapa from usuario where id = ?", u.id()).orElse(null) : null;
        boolean filtrarEtapa = u.papel() == Papel.ALUNO && elegiveis;
        return db.lista("""
                select o.*, e.nome as escola_nome, (f.usuario_id is not null) as favorita
                from oportunidade o left join escola e on e.id = o.escola_id
                left join favorito f on f.oportunidade_id = o.id and f.usuario_id = ?
                where o.status = 'PUBLICADA' and o.inscricao_ate >= current_date
                  and (o.escola_id is null or o.escola_id = ?)
                  and (?::text is null or o.tipo = ?) and (?::text is null or o.modalidade = ?)
                  and (not ? or f.usuario_id is not null)
                  and (not ? or o.etapa_minima is null or %s <= %s)
                order by o.inscricao_ate""".formatted(ORDEM_ETAPA.formatted("o.etapa_minima"), ORDEM_ETAPA.formatted("?::text")),
                u.id(), u.escolaId(), tipo, tipo, modalidade, modalidade, favoritas, filtrarEtapa, etapa);
    }

    @GetMapping("/gestao")
    public List<Map<String, Object>> gestao(@RequestParam(required = false) String status) {
        SessaoUsuario u = Atual.u();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        boolean admin = u.papel() == Papel.ADMIN_CK;
        return db.lista("""
                select o.*, e.nome as escola_nome, c.nome as criado_por_nome from oportunidade o left join escola e on e.id = o.escola_id
                join usuario c on c.id = o.criado_por
                where (? or o.criado_por = ? or (o.escola_id = ? and ?)) and (?::text is null or o.status = ?)
                order by o.criado_em desc limit 300""", admin, u.id(), u.escolaId(), u.eh(Papel.GESTOR, Papel.SECRETARIA), status, status);
    }

    @GetMapping("/{id}")
    public Map<String, Object> detalhe(@PathVariable UUID id) {
        SessaoUsuario u = Atual.u();
        return db.um("""
                select o.*, e.nome as escola_nome, exists (select 1 from favorito f where f.oportunidade_id = o.id and f.usuario_id = ?) as favorita
                from oportunidade o left join escola e on e.id = o.escola_id
                where o.id = ? and (o.status = 'PUBLICADA' and (o.escola_id is null or o.escola_id = ?) or ? or o.criado_por = ? or (o.escola_id = ? and ?))""",
                u.id(), id, u.escolaId(), u.papel() == Papel.ADMIN_CK, u.id(), u.escolaId(), u.eh(Papel.GESTOR, Papel.SECRETARIA));
    }

    public record Nova(@NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                       @NotBlank(message = "Informe a organização responsável.") @Size(max = 200) String organizacao,
                       @NotBlank @Pattern(regexp = "ESTAGIO|APRENDIZ|CURSO|EVENTO|OUTRO", message = "Tipo inválido.") String tipo,
                       @NotBlank(message = "Descreva a oportunidade.") @Size(max = 20000) String descricao,
                       @Size(max = 10000) String requisitos, @Size(max = 200) String local,
                       @NotBlank @Pattern(regexp = "PRESENCIAL|REMOTO|HIBRIDO", message = "Modalidade inválida.") String modalidade,
                       @Pattern(regexp = "^$|FUNDAMENTAL_I|FUNDAMENTAL_II|MEDIO", message = "Etapa inválida.") String etapaMinima,
                       @NotNull(message = "Informe o prazo de inscrição.") LocalDate inscricaoAte,
                       @NotBlank(message = "Informe o link oficial.") @Pattern(regexp = "^https?://.+", message = "Link inválido.") String linkOficial,
                       boolean somenteMinhaEscola) {
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criar(@Valid @RequestBody Nova n) {
        SessaoUsuario u = Atual.u();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        if (n.inscricaoAte().isBefore(LocalDate.now())) throw ApiException.invalido("O prazo de inscrição já passou.");
        boolean admin = u.papel() == Papel.ADMIN_CK;
        String status = admin ? "PUBLICADA" : "EM_ANALISE";
        UUID escola = !admin && n.somenteMinhaEscola() ? u.escolaId() : null;
        UUID id = db.inserir("""
                        insert into oportunidade (escola_id, titulo, organizacao, tipo, descricao, requisitos, local, modalidade, etapa_minima, inscricao_ate, link_oficial, status, criado_por)
                        values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                escola, n.titulo().trim(), n.organizacao().trim(), n.tipo(), n.descricao(), n.requisitos(), n.local(), n.modalidade(),
                n.etapaMinima() == null || n.etapaMinima().isBlank() ? null : n.etapaMinima(), n.inscricaoAte(), n.linkOficial(), status, u.id());
        auditoria.registrar("CRIAR_OPORTUNIDADE", "oportunidade", id, status);
        return Map.of("id", id, "status", status);
    }

    public record Moderacao(@NotBlank String decisao, @Size(max = 2000) String motivo) {
    }

    @PostMapping("/{id}/moderacao")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @Transactional
    public void moderar(@PathVariable UUID id, @Valid @RequestBody Moderacao m) {
        Map<String, Object> o = db.um("select * from oportunidade where id = ?", id);
        if (!"EM_ANALISE".equals(o.get("status"))) throw ApiException.invalido("A oportunidade não está em análise.");
        String status = switch (m.decisao()) {
            case "PUBLICAR" -> "PUBLICADA";
            case "REJEITAR" -> "REJEITADA";
            default -> throw ApiException.invalido("Decisão inválida.");
        };
        if ("REJEITADA".equals(status) && (m.motivo() == null || m.motivo().isBlank())) throw ApiException.invalido("Informe o motivo.");
        db.exec("update oportunidade set status = ?, motivo = ?, atualizado_em = now() where id = ?", status, m.motivo(), id);
        notificacoes.criar((UUID) o.get("criado_por"), "OPORTUNIDADE", "Oportunidade " + ("PUBLICADA".equals(status) ? "publicada" : "rejeitada") + ": " + o.get("titulo"), "/oportunidades/" + id, null);
        auditoria.registrar("MODERAR_OPORTUNIDADE", "oportunidade", id, status);
    }

    @PostMapping("/{id}/encerrar")
    @Transactional
    public void encerrar(@PathVariable UUID id) {
        SessaoUsuario u = Atual.u();
        Map<String, Object> o = db.um("select * from oportunidade where id = ?", id);
        boolean pode = u.papel() == Papel.ADMIN_CK || u.id().equals(o.get("criado_por"))
                || (u.eh(Papel.GESTOR, Papel.SECRETARIA) && u.escolaId() != null && u.escolaId().equals(o.get("escola_id")));
        if (!pode) throw ApiException.negado();
        db.exec("update oportunidade set status = 'ENCERRADA', atualizado_em = now() where id = ?", id);
        auditoria.registrar("ENCERRAR_OPORTUNIDADE", "oportunidade", id, null);
    }

    @PostMapping("/{id}/favorito")
    public void favoritar(@PathVariable UUID id) {
        detalhe(id);
        db.exec("insert into favorito (usuario_id, oportunidade_id) values (?, ?) on conflict do nothing", Atual.u().id(), id);
    }

    @DeleteMapping("/{id}/favorito")
    public void desfavoritar(@PathVariable UUID id) {
        db.exec("delete from favorito where usuario_id = ? and oportunidade_id = ?", Atual.u().id(), id);
    }
}
