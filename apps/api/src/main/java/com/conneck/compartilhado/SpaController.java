package com.conneck.compartilhado;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {
    // A raiz mostra a página de apresentação estática (apps/web/public/inicio) quando ela foi empacotada;
    // sem ela, a raiz continua abrindo o app, como antes.
    private static final boolean APRESENTACAO = new ClassPathResource("static/inicio/index.html").exists();

    @GetMapping("/")
    public String raiz() {
        return APRESENTACAO ? "forward:/inicio/index.html" : "forward:/index.html";
    }

    @GetMapping({"/{c:^(?!api|assets|arte|marca|personagem|inicio)[^\\.]*}", "/{c:^(?!api|assets|arte|marca|personagem|inicio)[^\\.]*}/**"})
    public String index() {
        return "forward:/index.html";
    }
}
