package com.conneck.compartilhado;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.Optional;

public final class Atual {
    private static final ThreadLocal<Boolean> SISTEMA = ThreadLocal.withInitial(() -> false);

    private Atual() {
    }

    public static Optional<SessaoUsuario> talvez() {
        Authentication a = SecurityContextHolder.getContext().getAuthentication();
        if (a != null && a.getPrincipal() instanceof SessaoUsuario s) return Optional.of(s);
        return Optional.empty();
    }

    public static SessaoUsuario u() {
        return talvez().orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Sessão expirada. Entre novamente."));
    }

    public static boolean sistema() {
        return SISTEMA.get();
    }

    public static <T> T comoSistema(java.util.function.Supplier<T> acao) {
        boolean anterior = SISTEMA.get();
        SISTEMA.set(true);
        try {
            return acao.get();
        } finally {
            SISTEMA.set(anterior);
        }
    }

    public static void comoSistema(Runnable acao) {
        comoSistema(() -> {
            acao.run();
            return null;
        });
    }
}
