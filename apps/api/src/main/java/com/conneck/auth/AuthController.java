package com.conneck.auth;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Correio;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.Propriedades;
import com.conneck.compartilhado.SessaoUsuario;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final String MFA_PENDENTE = "conneck.mfa.pendente";
    private static final String MFA_CONFIG = "conneck.mfa.config";
    private final Map<String, Tentativas> tentativas = new ConcurrentHashMap<>();
    private final Db db;
    private final PasswordEncoder encoder;
    private final SecurityContextRepository contextos;
    private final Tokens tokens;
    private final Correio email;
    private final Sessoes sessoes;
    private final Auditoria auditoria;
    private final Propriedades props;
    private final String hashFalso;

    public AuthController(Db db, PasswordEncoder encoder, SecurityContextRepository contextos, Tokens tokens, Correio email,
                          Sessoes sessoes, Auditoria auditoria, Propriedades props) {
        this.db = db;
        this.encoder = encoder;
        this.contextos = contextos;
        this.tokens = tokens;
        this.email = email;
        this.sessoes = sessoes;
        this.auditoria = auditoria;
        this.props = props;
        this.hashFalso = encoder.encode(UUID.randomUUID().toString());
    }

    private record Tentativas(int falhas, Instant bloqueadoAte) {
    }

    public record Entrar(@NotBlank(message = "Informe o e-mail ou identificador.") String login,
                         @NotBlank(message = "Informe a senha.") String senha) {
    }

    public record Codigo(@NotBlank(message = "Informe o código.") String codigo) {
    }

    public record NovaSenha(@NotBlank String token,
                            @NotBlank @Size(min = 10, max = 72, message = "A senha deve ter entre 10 e 72 caracteres.") String senha) {
    }

    public record Recuperar(@NotBlank(message = "Informe o e-mail.") @Email(message = "E-mail inválido.") String email) {
    }

    private static void validarSenha(String senha) {
        if (!senha.matches(".*[A-Za-z].*") || !senha.matches(".*\\d.*"))
            throw ApiException.invalido("A senha deve conter letras e números.");
    }

    private Map<String, Object> buscar(String login) {
        String l = login.trim().toLowerCase();
        List<Map<String, Object>> r = db.lista("""
                select u.*, e.status as escola_status, e.nome as escola_nome from usuario u left join escola e on e.id = u.escola_id
                where lower(u.email) = ? or lower(u.identificador) = ?""", l, l);
        return r.size() == 1 ? r.get(0) : null;
    }

    private static SessaoUsuario sessao(Map<String, Object> u) {
        return new SessaoUsuario((UUID) u.get("id"), (UUID) u.get("escola_id"), (String) u.get("nome"), (String) u.get("email"),
                Papel.valueOf((String) u.get("papel")), (String) u.get("etapa"));
    }

    private void falha(String chave) {
        tentativas.compute(chave, (k, t) -> {
            int f = t == null ? 1 : t.falhas() + 1;
            return new Tentativas(f, f >= 5 ? Instant.now().plus(Duration.ofMinutes(15)) : null);
        });
    }

    private void verificarBloqueio(String chave) {
        Tentativas t = tentativas.get(chave);
        if (t != null && t.bloqueadoAte() != null) {
            if (t.bloqueadoAte().isAfter(Instant.now()))
                throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Muitas tentativas. Aguarde alguns minutos e tente novamente.");
            tentativas.remove(chave);
        }
    }

    @PostMapping("/entrar")
    public Map<String, Object> entrar(@Valid @RequestBody Entrar r, HttpServletRequest req, HttpServletResponse res) {
        String chave = r.login().trim().toLowerCase();
        verificarBloqueio(chave);
        Map<String, Object> u = buscar(r.login());
        String hash = u == null || u.get("senha_hash") == null ? hashFalso : (String) u.get("senha_hash");
        boolean ok = encoder.matches(r.senha(), hash) && u != null && Boolean.TRUE.equals(u.get("ativo"));
        if (ok && u.get("escola_id") != null && !"APROVADA".equals(u.get("escola_status"))) ok = false;
        if (!ok) {
            falha(chave);
            throw new ApiException(HttpStatus.UNAUTHORIZED, "E-mail, identificador ou senha inválidos.");
        }
        tentativas.remove(chave);
        Papel papel = Papel.valueOf((String) u.get("papel"));
        HttpSession s = req.getSession(true);
        s.removeAttribute(MFA_CONFIG);
        s.removeAttribute(MFA_PENDENTE);
        if (papel.privilegiado() && props.mfa().obrigatorio()) {
            req.changeSessionId();
            if (Boolean.TRUE.equals(u.get("mfa_ativo"))) {
                s.setAttribute(MFA_PENDENTE, u.get("id").toString());
                return Map.of("etapa", "MFA");
            }
            String segredo = Totp.novoSegredo();
            s.setAttribute(MFA_CONFIG, u.get("id") + ":" + segredo);
            return Map.of("etapa", "CONFIGURAR_MFA", "segredo", segredo, "uri", Totp.uri("ConneCK", (String) u.get("email"), segredo));
        }
        return autenticar(u, req, res);
    }

    @PostMapping("/mfa")
    public Map<String, Object> mfa(@Valid @RequestBody Codigo c, HttpServletRequest req, HttpServletResponse res) {
        HttpSession s = req.getSession(false);
        Object id = s == null ? null : s.getAttribute(MFA_PENDENTE);
        if (id == null) throw new ApiException(HttpStatus.UNAUTHORIZED, "Sessão de verificação expirada. Entre novamente.");
        verificarBloqueio("mfa:" + id);
        Map<String, Object> u = db.um("select u.*, e.nome as escola_nome from usuario u left join escola e on e.id = u.escola_id where u.id = ?", UUID.fromString(id.toString()));
        if (!Totp.valido((String) u.get("totp_secret"), c.codigo().trim())) {
            falha("mfa:" + id);
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Código inválido.");
        }
        s.removeAttribute(MFA_PENDENTE);
        return autenticar(u, req, res);
    }

    @PostMapping("/mfa/configurar")
    @Transactional
    public Map<String, Object> configurarMfa(@Valid @RequestBody Codigo c, HttpServletRequest req, HttpServletResponse res) {
        HttpSession s = req.getSession(false);
        Object v = s == null ? null : s.getAttribute(MFA_CONFIG);
        if (v == null) throw new ApiException(HttpStatus.UNAUTHORIZED, "Sessão de configuração expirada. Entre novamente.");
        String[] partes = v.toString().split(":");
        if (!Totp.valido(partes[1], c.codigo().trim())) throw new ApiException(HttpStatus.UNAUTHORIZED, "Código inválido. Confira o horário do aparelho.");
        UUID id = UUID.fromString(partes[0]);
        db.exec("update usuario set totp_secret = ?, mfa_ativo = true where id = ?", partes[1], id);
        s.removeAttribute(MFA_CONFIG);
        Map<String, Object> u = db.um("select u.*, e.nome as escola_nome from usuario u left join escola e on e.id = u.escola_id where u.id = ?", id);
        return autenticar(u, req, res);
    }

    private Map<String, Object> autenticar(Map<String, Object> u, HttpServletRequest req, HttpServletResponse res) {
        SessaoUsuario su = sessao(u);
        var auth = UsernamePasswordAuthenticationToken.authenticated(su, null, List.of(new SimpleGrantedAuthority("ROLE_" + su.papel())));
        SecurityContext ctx = SecurityContextHolder.createEmptyContext();
        ctx.setAuthentication(auth);
        SecurityContextHolder.setContext(ctx);
        req.changeSessionId();
        HttpSession s = req.getSession();
        s.setAttribute("conneck.agente", String.valueOf(req.getHeader("User-Agent")));
        contextos.saveContext(ctx, req, res);
        db.exec("update usuario set ultimo_acesso = now() where id = ?", su.id());
        auditoria.registrar("ENTRAR", "usuario", su.id(), null);
        return Map.of("etapa", "OK", "usuario", perfil(u));
    }

    private static Map<String, Object> perfil(Map<String, Object> u) {
        Map<String, Object> m = new LinkedHashMap<>();
        for (String k : List.of("id", "nome", "email", "papel", "etapa", "escola_id", "escola_nome", "mfa_ativo")) m.put(k, u.get(k));
        return m;
    }

    @GetMapping("/eu")
    public Map<String, Object> eu() {
        SessaoUsuario s = Atual.u();
        return perfil(db.um("select u.*, e.nome as escola_nome from usuario u left join escola e on e.id = u.escola_id where u.id = ? and u.ativo", s.id()));
    }

    @GetMapping("/token/{tipo}/{token}")
    public Map<String, Object> token(@PathVariable String tipo, @PathVariable String token) {
        Map<String, Object> t = tokens.validar(token, tipo.toUpperCase());
        return Map.of("nome", t.get("nome"), "email", t.get("email"));
    }

    @PostMapping("/ativar")
    @Transactional
    public void ativar(@Valid @RequestBody NovaSenha r) {
        validarSenha(r.senha());
        Map<String, Object> t = tokens.validar(r.token(), "ATIVACAO");
        db.exec("update usuario set senha_hash = ?, ativo = true where id = ?", encoder.encode(r.senha()), t.get("usuario_id"));
        tokens.consumir((UUID) t.get("id"));
        Atual.comoSistema(() -> auditoria.registrar("ATIVAR_CONTA", "usuario", t.get("usuario_id"), null));
    }

    @PostMapping("/recuperar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void recuperar(@Valid @RequestBody Recuperar r) {
        Map<String, Object> u = buscar(r.email());
        if (u == null || !Boolean.TRUE.equals(u.get("ativo")) || !r.email().equalsIgnoreCase((String) u.get("email"))) return;
        String token = tokens.gerar((UUID) u.get("id"), "REDEFINICAO", Duration.ofHours(1));
        email.enviar((String) u.get("email"), "ConneCK: redefinição de senha",
                "Olá, " + u.get("nome") + ".\n\nPara criar uma nova senha, acesse o link abaixo em até 1 hora:\n"
                        + props.urlPublica() + "/redefinir-senha/" + token
                        + "\n\nSe você não pediu a redefinição, ignore esta mensagem.");
    }

    @PostMapping("/redefinir")
    @Transactional
    public void redefinir(@Valid @RequestBody NovaSenha r) {
        validarSenha(r.senha());
        Map<String, Object> t = tokens.validar(r.token(), "REDEFINICAO");
        UUID id = (UUID) t.get("usuario_id");
        db.exec("update usuario set senha_hash = ? where id = ?", encoder.encode(r.senha()), id);
        tokens.consumir((UUID) t.get("id"));
        sessoes.revogarTodas(id);
        Atual.comoSistema(() -> auditoria.registrar("REDEFINIR_SENHA", "usuario", id, null));
    }

    @GetMapping("/config")
    public Map<String, Object> config() {
        return Map.of("email_configurado", email.configurado());
    }
}
