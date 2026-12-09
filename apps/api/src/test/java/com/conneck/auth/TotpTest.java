package com.conneck.auth;

import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.*;

class TotpTest {

    @Test
    void geraCodigosDoRfc6238() {
        byte[] chave = "12345678901234567890".getBytes(StandardCharsets.US_ASCII);
        assertEquals("287082", Totp.gerar(chave, 59 / 30));
        assertEquals("081804", Totp.gerar(chave, 1111111109L / 30));
        assertEquals("005924", Totp.gerar(chave, 1234567890L / 30));
    }

    @Test
    void base32IdaEVolta() {
        String segredo = Totp.novoSegredo();
        assertEquals(segredo, Totp.base32(Totp.decodificar(segredo)));
        assertEquals(32, segredo.length());
    }

    @Test
    void rejeitaCodigoInvalido() {
        String segredo = Totp.novoSegredo();
        assertFalse(Totp.valido(segredo, "abc"));
        assertFalse(Totp.valido(null, "123456"));
        long passo = java.time.Instant.now().getEpochSecond() / 30;
        assertTrue(Totp.valido(segredo, Totp.gerar(Totp.decodificar(segredo), passo)));
    }
}
