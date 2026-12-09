package com.conneck.auth;

import org.springframework.session.FindByIndexNameSessionRepository;
import org.springframework.session.Session;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.UUID;

@Service
public class Sessoes {
    private final FindByIndexNameSessionRepository<? extends Session> repo;

    public Sessoes(FindByIndexNameSessionRepository<? extends Session> repo) {
        this.repo = repo;
    }

    public Collection<? extends Session> doUsuario(UUID usuarioId) {
        return repo.findByPrincipalName(usuarioId.toString()).values();
    }

    public void revogar(String sessionId) {
        repo.deleteById(sessionId);
    }

    public void revogarTodas(UUID usuarioId) {
        doUsuario(usuarioId).forEach(s -> repo.deleteById(s.getId()));
    }

    public void revogarTodas(Collection<UUID> usuarios) {
        usuarios.forEach(this::revogarTodas);
    }
}
