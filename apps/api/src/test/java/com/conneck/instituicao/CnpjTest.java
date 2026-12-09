package com.conneck.instituicao;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CnpjTest {

    @Test
    void validaDigitosVerificadores() {
        assertTrue(InstituicaoController.cnpjValido(InstituicaoController.soDigitos("11.444.777/0001-61")));
        assertFalse(InstituicaoController.cnpjValido("11444777000162"));
        assertFalse(InstituicaoController.cnpjValido("11111111111111"));
        assertFalse(InstituicaoController.cnpjValido("123"));
    }
}
