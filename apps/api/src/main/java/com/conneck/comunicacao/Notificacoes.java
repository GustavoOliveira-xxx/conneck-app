package com.conneck.comunicacao;

import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Propriedades;
import nl.martijndwars.webpush.Notification;
import nl.martijndwars.webpush.PushService;
import org.bouncycastle.jce.provider.BouncyCastleProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.security.Security;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class Notificacoes {
    private static final Logger log = LoggerFactory.getLogger(Notificacoes.class);
    private final Db db;
    private final Propriedades props;
    private PushService push;

    public Notificacoes(Db db, Propriedades props) {
        this.db = db;
        this.props = props;
        if (props.push().ativo()) {
            try {
                if (Security.getProvider(BouncyCastleProvider.PROVIDER_NAME) == null) Security.addProvider(new BouncyCastleProvider());
                push = new PushService(props.push().publica(), props.push().privada(), props.push().assunto());
            } catch (Exception e) {
                log.warn("Chaves VAPID inválidas; Web Push desativado: {}", e.getMessage());
            }
        }
    }

    public boolean pushAtivo() {
        return push != null;
    }

    public void criar(UUID usuarioId, String tipo, String titulo, String link, String chave) {
        int n = db.exec("""
                insert into notificacao (usuario_id, tipo, titulo, link, chave) values (?, ?, ?, ?, ?)
                on conflict do nothing""", usuarioId, tipo, titulo, link, chave);
        if (n > 0 && push != null) enviarPush(List.of(usuarioId), titulo, link);
    }

    public void criarParaTodos(Collection<UUID> usuarios, String tipo, String titulo, String link) {
        for (UUID u : usuarios) {
            db.exec("insert into notificacao (usuario_id, tipo, titulo, link) values (?, ?, ?, ?)", u, tipo, titulo, link);
        }
        if (push != null && !usuarios.isEmpty()) enviarPush(usuarios, titulo, link);
    }

    public List<UUID> alunosDaTurma(UUID turmaId) {
        return db.lista("select aluno_id from matricula where turma_id = ? and status = 'ATIVA'", turmaId)
                .stream().map(m -> (UUID) m.get("aluno_id")).toList();
    }

    @Async
    public void enviarPush(Collection<UUID> usuarios, String titulo, String link) {
        for (UUID u : usuarios) {
            for (Map<String, Object> s : db.lista("select id, endpoint, p256dh, auth from push_inscricao where usuario_id = ?", u)) {
                try {
                    String corpo = "{\"titulo\":" + json(titulo) + ",\"link\":" + json(link == null ? "/" : link) + "}";
                    var resp = push.send(new Notification((String) s.get("endpoint"), (String) s.get("p256dh"), (String) s.get("auth"), corpo));
                    int code = resp.getStatusLine().getStatusCode();
                    if (code == 404 || code == 410) db.exec("delete from push_inscricao where id = ?", s.get("id"));
                } catch (Exception e) {
                    log.debug("Falha no envio Web Push: {}", e.getMessage());
                }
            }
        }
    }

    private static String json(String s) {
        return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", " ") + "\"";
    }
}
