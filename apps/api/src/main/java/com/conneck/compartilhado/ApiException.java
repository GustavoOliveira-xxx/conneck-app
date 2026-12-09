package com.conneck.compartilhado;

import org.springframework.http.HttpStatus;

public class ApiException extends RuntimeException {
    private final HttpStatus status;

    public ApiException(HttpStatus status, String mensagem) {
        super(mensagem);
        this.status = status;
    }

    public HttpStatus status() {
        return status;
    }

    public static ApiException naoEncontrado() {
        return new ApiException(HttpStatus.NOT_FOUND, "Registro não encontrado.");
    }

    public static ApiException negado() {
        return new ApiException(HttpStatus.FORBIDDEN, "Você não tem permissão para esta ação.");
    }

    public static ApiException invalido(String mensagem) {
        return new ApiException(HttpStatus.UNPROCESSABLE_CONTENT, mensagem);
    }
}
