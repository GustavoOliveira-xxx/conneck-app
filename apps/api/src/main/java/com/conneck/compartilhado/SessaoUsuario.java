package com.conneck.compartilhado;

import java.io.Serializable;
import java.security.Principal;
import java.util.UUID;

public record SessaoUsuario(UUID id, UUID escolaId, String nome, String email, Papel papel, String etapa)
        implements Principal, Serializable {

    @Override
    public String getName() {
        return id.toString();
    }

    public boolean eh(Papel... papeis) {
        for (Papel p : papeis) if (p == papel) return true;
        return false;
    }
}
