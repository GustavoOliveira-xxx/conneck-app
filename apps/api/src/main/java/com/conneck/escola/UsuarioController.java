package com.conneck.escola;

import com.conneck.auth.Sessoes;
import com.conneck.auth.Tokens;
import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Correio;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private static final Set<String> ETAPAS = Set.of("FUNDAMENTAL_I", "FUNDAMENTAL_II", "MEDIO");
    private final Db db;
    private final Acesso acesso;
    private final Tokens tokens;
    private final Correio correio;
    private final Auditoria auditoria;
    private final Sessoes sessoes;

    public UsuarioController(Db db, Acesso acesso, Tokens tokens, Correio correio, Auditoria auditoria, Sessoes sessoes) {
        this.db = db;
        this.acesso = acesso;
        this.tokens = tokens;
        this.correio = correio;
        this.auditoria = auditoria;
        this.sessoes = sessoes;
    }

    public record NovoUsuario(@NotBlank(message = "Informe o nome.") @Size(max = 200) String nome,
                              @NotBlank(message = "Informe o e-mail.") @Email(message = "E-mail inválido.") String email,
                              @Size(max = 60) String identificador,
                              @NotNull(message = "Informe o perfil.") Papel papel,
                              String etapa,
                              UUID turmaId) {
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam(required = false) Papel papel, @RequestParam(required = false) String busca) {
        SessaoUsuario u = acesso.escolar();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        String b = busca == null || busca.isBlank() ? null : "%" + busca.trim().toLowerCase() + "%";
        return db.lista("""
                select u.id, u.nome, u.email, u.identificador, u.papel, u.etapa, u.ativo, u.ultimo_acesso, u.criado_em,
                       (u.senha_hash is not null) as ativada, m.turma_id, t.nome as turma_nome
                from usuario u left join matricula m on m.aluno_id = u.id and m.status = 'ATIVA' left join turma t on t.id = m.turma_id
                where u.escola_id = ? and (?::text is null or u.papel = ?)
                  and (?::text is null or lower(u.nome) like ? or lower(u.email) like ? or lower(coalesce(u.identificador, '')) like ?)
                order by u.nome""", u.escolaId(), papel == null ? null : papel.name(), papel == null ? null : papel.name(), b, b, b, b);
    }

    private void validar(SessaoUsuario gestor, NovoUsuario n) {
        if (n.papel() == Papel.ADMIN_CK) throw ApiException.negado();
        if (n.papel() == Papel.GESTOR && gestor.papel() != Papel.GESTOR) throw ApiException.negado();
        if (n.papel() == Papel.ALUNO && (n.etapa() == null || !ETAPAS.contains(n.etapa())))
            throw ApiException.invalido("Informe a etapa escolar do aluno.");
    }

    private Map<String, Object> criarInterno(SessaoUsuario g, NovoUsuario n) {
        validar(g, n);
        UUID id = db.inserir("insert into usuario (escola_id, nome, email, identificador, papel, etapa, ativo) values (?, ?, ?, ?, ?, ?, false)",
                g.escolaId(), n.nome().trim(), n.email().trim().toLowerCase(), blank(n.identificador()), n.papel().name(),
                n.papel() == Papel.ALUNO ? n.etapa() : null);
        if (n.papel() == Papel.ALUNO && n.turmaId() != null) {
            db.um("select id from turma where id = ?", n.turmaId());
            db.exec("insert into matricula (escola_id, aluno_id, turma_id) values (?, ?, ?)", g.escolaId(), id, n.turmaId());
        }
        String link = tokens.linkAtivacao(id);
        correio.enviar(n.email(), "ConneCK: ative sua conta", "Olá, " + n.nome() + ".\n\nSua conta no ConneCK foi criada. Ative-a em até 7 dias: " + link);
        return Map.of("id", id, "link_ativacao", link);
    }

    private static String blank(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criar(@Valid @RequestBody NovoUsuario n) {
        SessaoUsuario g = acesso.gestao();
        acesso.limiteUsuarios(g.escolaId(), 1);
        if (db.existe("select 1 from usuario where lower(email) = lower(?)", n.email()))
            throw new ApiException(HttpStatus.CONFLICT, "Já existe um usuário com este e-mail.");
        Map<String, Object> r = criarInterno(g, n);
        auditoria.registrar("CRIAR_USUARIO", "usuario", r.get("id"), n.papel() + " " + n.email());
        return r;
    }

    public record Edicao(@NotBlank @Size(max = 200) String nome, @NotNull Papel papel, String etapa, @Size(max = 60) String identificador, boolean ativo) {
    }

    @PutMapping("/{id}")
    @Transactional
    public void editar(@PathVariable UUID id, @Valid @RequestBody Edicao e) {
        SessaoUsuario g = acesso.gestao();
        Map<String, Object> alvo = db.um("select * from usuario where id = ? and escola_id = ?", id, g.escolaId());
        if (e.papel() == Papel.ADMIN_CK) throw ApiException.negado();
        boolean envolveGestor = "GESTOR".equals(alvo.get("papel")) || e.papel() == Papel.GESTOR;
        if (envolveGestor && g.papel() != Papel.GESTOR) throw ApiException.negado();
        if (id.equals(g.id()) && (!e.ativo() || e.papel() != g.papel())) throw ApiException.invalido("Você não pode desativar ou alterar o próprio perfil.");
        if (e.papel() == Papel.ALUNO && (e.etapa() == null || !ETAPAS.contains(e.etapa()))) throw ApiException.invalido("Informe a etapa escolar do aluno.");
        boolean ativar = e.ativo() && alvo.get("senha_hash") != null;
        db.exec("update usuario set nome = ?, papel = ?, etapa = ?, identificador = ?, ativo = ? where id = ?",
                e.nome().trim(), e.papel().name(), e.papel() == Papel.ALUNO ? e.etapa() : null, blank(e.identificador()), ativar, id);
        if (!e.ativo() || !e.papel().name().equals(alvo.get("papel"))) sessoes.revogarTodas(id);
        auditoria.registrar("EDITAR_USUARIO", "usuario", id, alvo.get("papel") + " -> " + e.papel() + (e.ativo() ? "" : " (desativado)"));
    }

    @PostMapping("/{id}/convite")
    @Transactional
    public Map<String, Object> convite(@PathVariable UUID id) {
        SessaoUsuario g = acesso.gestao();
        Map<String, Object> alvo = db.um("select * from usuario where id = ? and escola_id = ?", id, g.escolaId());
        if ("GESTOR".equals(alvo.get("papel")) && g.papel() != Papel.GESTOR) throw ApiException.negado();
        String link = tokens.linkAtivacao(id);
        db.exec("update usuario set senha_hash = null, ativo = false, totp_secret = null, mfa_ativo = false where id = ?", id);
        sessoes.revogarTodas(id);
        correio.enviar((String) alvo.get("email"), "ConneCK: ative sua conta", "Acesse para definir sua senha em até 7 dias: " + link);
        auditoria.registrar("REENVIAR_ACESSO", "usuario", id, null);
        return Map.of("link_ativacao", link);
    }

    @PostMapping("/importar")
    @Transactional
    public Map<String, Object> importar(@RequestParam("arquivo") MultipartFile arquivo, @RequestParam(defaultValue = "false") boolean simular) throws Exception {
        SessaoUsuario g = acesso.gestao();
        Map<String, UUID> turmas = new HashMap<>();
        db.lista("select id, nome from turma where ativa").forEach(t -> turmas.put(((String) t.get("nome")).trim().toLowerCase(), (UUID) t.get("id")));
        List<Map<String, Object>> erros = new ArrayList<>();
        List<NovoUsuario> validos = new ArrayList<>();
        Set<String> emails = new HashSet<>();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(arquivo.getInputStream(), StandardCharsets.UTF_8))) {
            String cab = r.readLine();
            if (cab == null) throw ApiException.invalido("Arquivo vazio.");
            String sep = cab.contains(";") ? ";" : ",";
            List<String> colunas = Arrays.stream(cab.replace("﻿", "").split(sep)).map(s -> s.trim().toLowerCase()).toList();
            for (String c : List.of("nome", "email", "perfil"))
                if (!colunas.contains(c)) throw ApiException.invalido("Coluna obrigatória ausente: " + c + ". Use: nome;email;perfil;identificador;etapa;turma");
            String linha;
            int n = 1;
            while ((linha = r.readLine()) != null) {
                n++;
                if (linha.isBlank()) continue;
                String[] v = linha.split(sep, -1);
                Map<String, String> c = new HashMap<>();
                for (int i = 0; i < colunas.size() && i < v.length; i++) c.put(colunas.get(i), v[i].trim());
                List<String> problemas = new ArrayList<>();
                String email = c.getOrDefault("email", "").toLowerCase();
                Papel papel = null;
                try {
                    papel = Papel.valueOf(c.getOrDefault("perfil", "").toUpperCase());
                } catch (IllegalArgumentException ex) {
                    problemas.add("perfil inválido");
                }
                if (c.getOrDefault("nome", "").isBlank()) problemas.add("nome obrigatório");
                if (!email.matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) problemas.add("e-mail inválido");
                else if (!emails.add(email) || db.existe("select 1 from usuario where lower(email) = ?", email)) problemas.add("e-mail já cadastrado");
                String etapa = c.getOrDefault("etapa", "").toUpperCase();
                if (papel == Papel.ALUNO && !ETAPAS.contains(etapa)) problemas.add("etapa inválida");
                if (papel == Papel.ADMIN_CK || (papel == Papel.GESTOR && g.papel() != Papel.GESTOR)) problemas.add("perfil não permitido");
                UUID turma = null;
                String nomeTurma = c.getOrDefault("turma", "");
                if (!nomeTurma.isBlank()) {
                    turma = turmas.get(nomeTurma.toLowerCase());
                    if (turma == null) problemas.add("turma não encontrada");
                }
                if (problemas.isEmpty()) validos.add(new NovoUsuario(c.get("nome"), email, c.get("identificador"), papel, etapa, turma));
                else erros.add(Map.of("linha", n, "problemas", String.join(", ", problemas)));
            }
        }
        if (!simular && erros.isEmpty()) {
            acesso.limiteUsuarios(g.escolaId(), validos.size());
            for (NovoUsuario v : validos) criarInterno(g, v);
            auditoria.registrar("IMPORTAR_USUARIOS", "usuario", null, validos.size() + " usuários");
        }
        return Map.of("validos", validos.size(), "erros", erros, "importado", !simular && erros.isEmpty());
    }
}
