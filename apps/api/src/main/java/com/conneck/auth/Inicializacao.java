package com.conneck.auth;

import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Propriedades;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@Order(1)
public class Inicializacao implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(Inicializacao.class);
    private final Db db;
    private final Propriedades props;
    private final PasswordEncoder encoder;

    public Inicializacao(Db db, Propriedades props, PasswordEncoder encoder) {
        this.db = db;
        this.props = props;
        this.encoder = encoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        var a = props.admin();
        if (a.email() == null || a.email().isBlank() || a.senha() == null || a.senha().isBlank()) return;
        Atual.comoSistema(() -> {
            if (db.existe("select 1 from usuario where lower(email) = lower(?)", a.email())) return;
            db.exec("insert into usuario (nome, email, senha_hash, papel, ativo) values (?, ?, ?, 'ADMIN_CK', true)",
                    a.nome(), a.email().trim().toLowerCase(), encoder.encode(a.senha()));
            log.info("Administrador CK inicial criado para {}", a.email());
        });
    }
}
