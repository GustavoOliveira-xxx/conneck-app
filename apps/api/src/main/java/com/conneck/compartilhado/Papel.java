package com.conneck.compartilhado;

public enum Papel {
    ADMIN_CK, GESTOR, SECRETARIA, PROFESSOR, ALUNO;

    public boolean privilegiado() {
        return this == ADMIN_CK || this == GESTOR || this == SECRETARIA;
    }
}
