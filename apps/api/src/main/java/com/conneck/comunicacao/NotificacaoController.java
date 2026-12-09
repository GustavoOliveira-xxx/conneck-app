package com.conneck.comunicacao;

import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Propriedades;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/notificacoes")
public class NotificacaoController {
    private final Db db;
    private final Notificacoes notificacoes;
    private final Propriedades props;

    public NotificacaoController(Db db, Notificacoes notificacoes, Propriedades props) {
        this.db = db;
        this.notificacoes = notificacoes;
        this.props = props;
    }

    @GetMapping
    public List<Map<String, Object>> listar() {
        return db.lista("select id, tipo, titulo, link, criada_em, lida_em from notificacao where usuario_id = ? order by criada_em desc limit 100", Atual.u().id());
    }

    @GetMapping("/resumo")
    public Map<String, Object> resumo() {
        return Map.of("nao_lidas", db.contar("select count(*) from notificacao where usuario_id = ? and lida_em is null", Atual.u().id()));
    }

    @PostMapping("/{id}/lida")
    public void lida(@PathVariable UUID id) {
        db.exec("update notificacao set lida_em = now() where id = ? and usuario_id = ? and lida_em is null", id, Atual.u().id());
    }

    @PostMapping("/lidas")
    public void todasLidas() {
        db.exec("update notificacao set lida_em = now() where usuario_id = ? and lida_em is null", Atual.u().id());
    }

    @GetMapping("/push")
    public Map<String, Object> pushConfig() {
        return Map.of("ativo", notificacoes.pushAtivo(), "chave_publica", notificacoes.pushAtivo() ? props.push().publica() : "");
    }

    public record Inscricao(@NotBlank String endpoint, @NotBlank String p256dh, @NotBlank String auth) {
    }

    @PostMapping("/push")
    public void inscrever(@Valid @RequestBody Inscricao i) {
        db.exec("""
                insert into push_inscricao (usuario_id, endpoint, p256dh, auth) values (?, ?, ?, ?)
                on conflict (endpoint) do update set usuario_id = excluded.usuario_id, p256dh = excluded.p256dh, auth = excluded.auth""",
                Atual.u().id(), i.endpoint(), i.p256dh(), i.auth());
    }

    @DeleteMapping("/push")
    public void cancelar(@RequestParam String endpoint) {
        db.exec("delete from push_inscricao where endpoint = ? and usuario_id = ?", endpoint, Atual.u().id());
    }
}
