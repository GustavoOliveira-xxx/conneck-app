package com.conneck.instituicao;

import com.conneck.auth.Sessoes;
import com.conneck.auth.Tokens;
import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Correio;
import com.conneck.compartilhado.Db;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@RestController
public class InstituicaoController {
    private final Db db;
    private final Tokens tokens;
    private final Correio correio;
    private final Auditoria auditoria;
    private final Sessoes sessoes;

    public InstituicaoController(Db db, Tokens tokens, Correio correio, Auditoria auditoria, Sessoes sessoes) {
        this.db = db;
        this.tokens = tokens;
        this.correio = correio;
        this.auditoria = auditoria;
        this.sessoes = sessoes;
    }

    public record Solicitacao(
            @NotBlank(message = "Informe o nome da instituição.") @Size(max = 200) String nome,
            @NotBlank(message = "Informe o CNPJ.") @Pattern(regexp = "\\d{2}\\.?\\d{3}\\.?\\d{3}/?\\d{4}-?\\d{2}", message = "CNPJ inválido.") String cnpj,
            @NotBlank(message = "Informe o e-mail institucional.") @Email(message = "E-mail inválido.") String email,
            @Size(max = 30) String telefone,
            @NotBlank(message = "Informe a cidade.") String cidade,
            @NotBlank(message = "Informe a UF.") @Pattern(regexp = "[A-Za-z]{2}", message = "UF inválida.") String uf,
            @NotBlank(message = "Informe o nome do representante.") String representanteNome,
            @NotBlank(message = "Informe o e-mail do representante.") @Email(message = "E-mail inválido.") String representanteEmail,
            @NotBlank(message = "Informe o cargo do representante.") String representanteCargo,
            @Size(max = 2000) String documentoDescricao,
            @AssertTrue(message = "É necessário aceitar os termos de uso e a política de privacidade.") boolean aceiteTermos) {
    }

    static String soDigitos(String cnpj) {
        return cnpj.replaceAll("\\D", "");
    }

    static boolean cnpjValido(String c) {
        if (c.length() != 14 || c.chars().distinct().count() == 1) return false;
        int[] p1 = {5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2}, p2 = {6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2};
        int s = 0;
        for (int i = 0; i < 12; i++) s += (c.charAt(i) - '0') * p1[i];
        int d1 = s % 11 < 2 ? 0 : 11 - s % 11;
        s = 0;
        for (int i = 0; i < 13; i++) s += (c.charAt(i) - '0') * p2[i];
        int d2 = s % 11 < 2 ? 0 : 11 - s % 11;
        return d1 == c.charAt(12) - '0' && d2 == c.charAt(13) - '0';
    }

    @PostMapping("/api/publico/instituicoes")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> solicitar(@Valid @RequestBody Solicitacao s) {
        String cnpj = soDigitos(s.cnpj());
        if (!cnpjValido(cnpj)) throw ApiException.invalido("CNPJ inválido.");
        if (db.existe("select 1 from escola where cnpj = ?", cnpj))
            throw new ApiException(HttpStatus.CONFLICT, "Já existe uma solicitação para este CNPJ.");
        if (db.existe("select 1 from usuario where lower(email) = lower(?)", s.representanteEmail()))
            throw new ApiException(HttpStatus.CONFLICT, "O e-mail do representante já está em uso.");
        UUID id = db.inserir("""
                        insert into escola (nome, cnpj, email, telefone, cidade, uf, representante_nome, representante_email, representante_cargo, documento_descricao)
                        values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                s.nome().trim(), cnpj, s.email().trim().toLowerCase(), s.telefone(), s.cidade().trim(), s.uf().toUpperCase(),
                s.representanteNome().trim(), s.representanteEmail().trim().toLowerCase(), s.representanteCargo().trim(), s.documentoDescricao());
        auditoria.registrarEscola(id, "SOLICITAR_INGRESSO", "escola", id, s.nome());
        return Map.of("id", id, "status", "PENDENTE");
    }

    @GetMapping("/api/admin/instituicoes")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public List<Map<String, Object>> listar(@RequestParam(required = false) String status) {
        return db.lista("""
                select e.*, (select count(*) from usuario u where u.escola_id = e.id) as usuarios,
                       (select coalesce(sum(a.tamanho), 0) from anexo a where a.escola_id = e.id) as armazenamento_bytes
                from escola e where (?::text is null or e.status = ?) order by e.criado_em desc""", status, status);
    }

    @GetMapping("/api/admin/instituicoes/{id}")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public Map<String, Object> detalhe(@PathVariable UUID id) {
        return db.um("select * from escola where id = ?", id);
    }

    public record Analise(@NotBlank(message = "Informe a decisão.") String decisao, @Size(max = 2000) String motivo) {
    }

    @PostMapping("/api/admin/instituicoes/{id}/analise")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @Transactional
    public Map<String, Object> analisar(@PathVariable UUID id, @Valid @RequestBody Analise a) {
        Map<String, Object> e = db.um("select * from escola where id = ? for update", id);
        if (!"PENDENTE".equals(e.get("status"))) throw ApiException.invalido("A solicitação já foi analisada.");
        if ("REJEITAR".equals(a.decisao())) {
            if (a.motivo() == null || a.motivo().isBlank()) throw ApiException.invalido("Informe o motivo da rejeição.");
            db.exec("update escola set status = 'REJEITADA', motivo = ?, analisado_em = now() where id = ?", a.motivo(), id);
            auditoria.registrarEscola(id, "REJEITAR_INSTITUICAO", "escola", id, a.motivo());
            correio.enviar((String) e.get("representante_email"), "ConneCK: solicitação de ingresso",
                    "A solicitação de ingresso de " + e.get("nome") + " não foi aprovada.\nMotivo: " + a.motivo());
            return Map.of("status", "REJEITADA");
        }
        if (!"APROVAR".equals(a.decisao())) throw ApiException.invalido("Decisão inválida.");
        db.exec("update escola set status = 'APROVADA', motivo = null, analisado_em = now() where id = ?", id);
        UUID gestor = db.inserir("insert into usuario (escola_id, nome, email, papel, ativo) values (?, ?, ?, 'GESTOR', false)",
                id, e.get("representante_nome"), e.get("representante_email"));
        String link = tokens.linkAtivacao(gestor);
        correio.enviar((String) e.get("representante_email"), "ConneCK: instituição aprovada",
                "A instituição " + e.get("nome") + " foi aprovada no ConneCK.\nAtive sua conta de gestão em até 7 dias: " + link);
        auditoria.registrarEscola(id, "APROVAR_INSTITUICAO", "escola", id, null);
        return Map.of("status", "APROVADA", "link_ativacao", link);
    }

    public record MudancaStatus(@NotBlank String status, @Size(max = 2000) String motivo) {
    }

    @PostMapping("/api/admin/instituicoes/{id}/status")
    @PreAuthorize("hasRole('ADMIN_CK')")
    @Transactional
    public void status(@PathVariable UUID id, @Valid @RequestBody MudancaStatus m) {
        Map<String, Object> e = db.um("select status from escola where id = ?", id);
        String atual = (String) e.get("status");
        Set<String> permitidos = switch (atual) {
            case "APROVADA" -> Set.of("SUSPENSA", "ENCERRADA");
            case "SUSPENSA" -> Set.of("APROVADA", "ENCERRADA");
            default -> Set.of();
        };
        if (!permitidos.contains(m.status())) throw ApiException.invalido("Transição de status não permitida.");
        if (!"APROVADA".equals(m.status()) && (m.motivo() == null || m.motivo().isBlank()))
            throw ApiException.invalido("Informe o motivo.");
        db.exec("update escola set status = ?, motivo = ? where id = ?", m.status(), m.motivo(), id);
        if (!"APROVADA".equals(m.status())) {
            List<UUID> usuarios = db.lista("select id from usuario where escola_id = ?", id).stream().map(r -> (UUID) r.get("id")).toList();
            sessoes.revogarTodas(usuarios);
        }
        auditoria.registrarEscola(id, "STATUS_INSTITUICAO", "escola", id, atual + " -> " + m.status() + (m.motivo() == null ? "" : ": " + m.motivo()));
    }

    public record Limites(@NotNull @Min(1) @Max(100000) Integer limiteUsuarios, @NotNull @Min(10) @Max(1048576) Integer limiteArmazenamentoMb) {
    }

    @PutMapping("/api/admin/instituicoes/{id}/limites")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public void limites(@PathVariable UUID id, @Valid @RequestBody Limites l) {
        db.exigir(db.exec("update escola set limite_usuarios = ?, limite_armazenamento_mb = ? where id = ?", l.limiteUsuarios(), l.limiteArmazenamentoMb(), id));
        auditoria.registrarEscola(id, "LIMITES_INSTITUICAO", "escola", id, l.limiteUsuarios() + " usuários, " + l.limiteArmazenamentoMb() + " MB");
    }

    @GetMapping("/api/admin/indicadores")
    @PreAuthorize("hasRole('ADMIN_CK')")
    public Map<String, Object> indicadores() {
        return Map.of(
                "instituicoes_por_status", db.lista("select status, count(*) as total from escola group by status order by status"),
                "usuarios_por_papel", db.lista("select papel, count(*) as total, count(*) filter (where ativo) as ativos from usuario group by papel order by papel"),
                "acessos_7_dias", db.contar("select count(*) from usuario where ultimo_acesso > now() - interval '7 days'"),
                "entregas_30_dias", db.contar("select count(*) from entrega where enviada_em > now() - interval '30 days'"),
                "oportunidades_publicadas", db.contar("select count(*) from oportunidade where status = 'PUBLICADA'"),
                "armazenamento_bytes", db.contar("select coalesce(sum(tamanho), 0) from anexo"));
    }

    @GetMapping("/api/auditoria")
    @PreAuthorize("hasAnyRole('ADMIN_CK','GESTOR')")
    public List<Map<String, Object>> auditoria(@RequestParam(required = false) String acao, @RequestParam(required = false) UUID escola) {
        var u = Atual.u();
        UUID filtroEscola = u.escolaId() != null ? u.escolaId() : escola;
        return db.lista("""
                select a.id, a.acao, a.entidade, a.entidade_id, a.detalhe, a.criado_em, u.nome as usuario_nome, e.nome as escola_nome
                from auditoria a left join usuario u on u.id = a.usuario_id left join escola e on e.id = a.escola_id
                where (?::uuid is null or a.escola_id = ?) and (?::text is null or a.acao = ?)
                order by a.criado_em desc limit 500""", filtroEscola, filtroEscola, acao, acao);
    }
}
