package com.conneck.compartilhado;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {
    @GetMapping({"/", "/{c:^(?!api|assets|arte|marca|personagem)[^\\.]*}", "/{c:^(?!api|assets|arte|marca|personagem)[^\\.]*}/**"})
    public String index() {
        return "forward:/index.html";
    }
}
