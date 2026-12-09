package com.conneck.atividade;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@RestController
@RequestMapping("/api/anexos")
public class AnexoController {
    private static final Set<String> TIPOS = Set.of("application/pdf", "image/png", "image/jpeg", "image/webp", "text/plain",
            "application/zip", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            "application/vnd.oasis.opendocument.text", "application/msword");
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;

    public AnexoController(Db db, Acesso acesso, Auditoria auditoria) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
    }

    private void autorizar(String tipo, UUID donoId, boolean escrita) {
        SessaoUsuario u = acesso.escolar();
        switch (tipo) {
            case "ATIVIDADE" -> {
                UUID td = db.valor(UUID.class, "select turma_disciplina_id from atividade where id = ?", donoId).orElseThrow(ApiException::naoEncontrado);
                if (escrita) acesso.podeEnsinar(td);
                else acesso.podeVer(td);
            }
            case "MATERIAL" -> {
                UUID td = db.valor(UUID.class, "select turma_disciplina_id from material where id = ?", donoId).orElseThrow(ApiException::naoEncontrado);
                if (escrita) acesso.podeEnsinar(td);
                else acesso.podeVer(td);
            }
            case "ENTREGA" -> {
                Map<String, Object> e = db.um("select e.aluno_id, e.status, a.turma_disciplina_id from entrega e join atividade a on a.id = e.atividade_id where e.id = ?", donoId);
                if (u.papel() == Papel.ALUNO) {
                    if (!u.id().equals(e.get("aluno_id"))) throw ApiException.negado();
                    if (escrita && !Set.of("RASCUNHO", "REENVIO_SOLICITADO").contains(e.get("status")))
                        throw ApiException.invalido("A entrega já foi enviada.");
                } else {
                    if (escrita) throw ApiException.negado();
                    acesso.podeVer((UUID) e.get("turma_disciplina_id"));
                }
            }
            default -> throw ApiException.invalido("Tipo de anexo inválido.");
        }
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam String tipo, @RequestParam UUID donoId) {
        autorizar(tipo, donoId, false);
        return db.lista("select id, nome, tipo_mime, tamanho, criado_em from anexo where dono_tipo = ? and dono_id = ? order by criado_em", tipo, donoId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> enviar(@RequestParam String tipo, @RequestParam UUID donoId, @RequestParam("arquivo") MultipartFile arquivo) throws Exception {
        SessaoUsuario u = acesso.escolar();
        autorizar(tipo, donoId, true);
        if (arquivo.isEmpty()) throw ApiException.invalido("Arquivo vazio.");
        String mime = arquivo.getContentType() == null ? "" : arquivo.getContentType();
        if (!TIPOS.contains(mime)) throw ApiException.invalido("Formato não permitido. Envie PDF, imagem, texto, documento ou planilha.");
        long usado = db.contar("select coalesce(sum(tamanho), 0) from anexo");
        long limite = db.contar("select limite_armazenamento_mb from escola where id = ?", u.escolaId()) * 1024L * 1024L;
        if (usado + arquivo.getSize() > limite) throw ApiException.invalido("Limite de armazenamento da instituição atingido.");
        String nome = arquivo.getOriginalFilename() == null ? "arquivo" : arquivo.getOriginalFilename().replaceAll("[\\\\/\\r\\n\"]", "_");
        UUID id = db.inserir("insert into anexo (escola_id, dono_tipo, dono_id, nome, tipo_mime, tamanho, conteudo, enviado_por) values (?, ?, ?, ?, ?, ?, ?, ?)",
                u.escolaId(), tipo, donoId, nome, mime, arquivo.getSize(), arquivo.getBytes(), u.id());
        auditoria.registrar("ENVIAR_ANEXO", "anexo", id, nome);
        return Map.of("id", id, "nome", nome);
    }

    @GetMapping("/{id}")
    public ResponseEntity<byte[]> baixar(@PathVariable UUID id) {
        Map<String, Object> a = db.um("select dono_tipo, dono_id, nome, tipo_mime from anexo where id = ?", id);
        autorizar((String) a.get("dono_tipo"), (UUID) a.get("dono_id"), false);
        byte[] conteudo = db.valor(byte[].class, "select conteudo from anexo where id = ?", id).orElseThrow(ApiException::naoEncontrado);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType((String) a.get("tipo_mime")))
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename((String) a.get("nome"), StandardCharsets.UTF_8).build().toString())
                .header("X-Content-Type-Options", "nosniff")
                .body(conteudo);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public void excluir(@PathVariable UUID id) {
        Map<String, Object> a = db.um("select dono_tipo, dono_id from anexo where id = ?", id);
        autorizar((String) a.get("dono_tipo"), (UUID) a.get("dono_id"), true);
        db.exec("delete from anexo where id = ?", id);
        auditoria.registrar("EXCLUIR_ANEXO", "anexo", id, null);
    }
}
