package com.conneck.auth;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Propriedades;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Map;
import java.util.UUID;

@Service
public class Tokens {
    private static final SecureRandom RANDOM = new SecureRandom();
    private final Db db;
    private final Propriedades props;

    public Tokens(Db db, Propriedades props) {
        this.db = db;
        this.props = props;
    }

    public static String hash(String valor) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(valor.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    public String gerar(UUID usuarioId, String tipo, Duration validade) {
        byte[] b = new byte[32];
        RANDOM.nextBytes(b);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(b);
        db.exec("update token_uso_unico set usado_em = now() where usuario_id = ? and tipo = ? and usado_em is null", usuarioId, tipo);
        db.exec("insert into token_uso_unico (usuario_id, tipo, token_hash, expira_em) values (?, ?, ?, ?)",
                usuarioId, tipo, hash(token), java.sql.Timestamp.from(Instant.now().plus(validade)));
        return token;
    }

    public String linkAtivacao(UUID usuarioId) {
        return props.urlPublica() + "/ativar/" + gerar(usuarioId, "ATIVACAO", Duration.ofDays(7));
    }

    public Map<String, Object> validar(String token, String tipo) {
        return db.talvez("""
                        select t.id, t.usuario_id, u.nome, u.email from token_uso_unico t join usuario u on u.id = t.usuario_id
                        where t.token_hash = ? and t.tipo = ? and t.usado_em is null and t.expira_em > now()""", hash(token), tipo)
                .orElseThrow(() -> new ApiException(HttpStatus.GONE, "Link inválido ou expirado. Solicite um novo."));
    }

    public void consumir(UUID tokenId) {
        db.exec("update token_uso_unico set usado_em = now() where id = ?", tokenId);
    }
}
