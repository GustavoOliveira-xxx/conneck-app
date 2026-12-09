package com.conneck.compartilhado;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class Correio {
    private static final Logger log = LoggerFactory.getLogger(Correio.class);
    private final ObjectProvider<JavaMailSender> sender;
    private final Propriedades props;
    private final String host;

    public Correio(ObjectProvider<JavaMailSender> sender, Propriedades props, @Value("${spring.mail.host:}") String host) {
        this.sender = sender;
        this.props = props;
        this.host = host;
    }

    public boolean configurado() {
        return !host.isBlank() && sender.getIfAvailable() != null;
    }

    @Async
    public void enviar(String para, String assunto, String texto) {
        JavaMailSender s = sender.getIfAvailable();
        if (!configurado()) {
            log.info("SMTP não configurado; e-mail para {} não enviado: {}", para, assunto);
            return;
        }
        try {
            SimpleMailMessage m = new SimpleMailMessage();
            m.setFrom(props.mailRemetente());
            m.setTo(para);
            m.setSubject(assunto);
            m.setText(texto);
            s.send(m);
        } catch (Exception e) {
            log.warn("Falha ao enviar e-mail para {}: {}", para, e.getMessage());
        }
    }
}
