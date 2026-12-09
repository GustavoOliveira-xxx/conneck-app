package com.conneck.compartilhado;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("conneck")
public record Propriedades(String urlPublica, String mailRemetente, Admin admin, Mfa mfa, Push push) {
    public record Admin(String nome, String email, String senha) {
    }

    public record Mfa(boolean obrigatorio) {
    }

    public record Push(String publica, String privada, String assunto) {
        public boolean ativo() {
            return publica != null && !publica.isBlank() && privada != null && !privada.isBlank();
        }
    }
}
