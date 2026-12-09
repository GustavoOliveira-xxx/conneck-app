package com.conneck.atividade;

import com.conneck.comunicacao.Notificacoes;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.escola.Acesso;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/materiais")
public class MaterialController {
    private final Db db;
    private final Acesso acesso;
    private final Auditoria auditoria;
    private final Notificacoes notificacoes;

    public MaterialController(Db db, Acesso acesso, Auditoria auditoria, Notificacoes notificacoes) {
        this.db = db;
        this.acesso = acesso;
        this.auditoria = auditoria;
        this.notificacoes = notificacoes;
    }

    public record Novo(@NotNull(message = "Selecione a turma e disciplina.") UUID turmaDisciplinaId,
                       @NotBlank(message = "Informe o título.") @Size(max = 200) String titulo,
                       @Size(max = 10000) String descricao,
                       @Size(max = 500) @Pattern(regexp = "^$|^https?://.+", message = "Informe um link começando com http:// ou https://.") String link) {
    }

    @GetMapping
    public List<Map<String, Object>> listar(@RequestParam UUID turmaDisciplinaId) {
        acesso.podeVer(turmaDisciplinaId);
        return db.lista("""
                select m.*, u.nome as autor_nome, (select count(*) from anexo a where a.dono_tipo = 'MATERIAL' and a.dono_id = m.id) as anexos
                from material m join usuario u on u.id = m.autor_id where m.turma_disciplina_id = ? order by m.criado_em desc""", turmaDisciplinaId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String, Object> criar(@Valid @RequestBody Novo n) {
        SessaoUsuario u = acesso.escolar();
        Map<String, Object> td = acesso.podeEnsinar(n.turmaDisciplinaId());
        UUID id = db.inserir("insert into material (escola_id, turma_disciplina_id, autor_id, titulo, descricao, link) values (?, ?, ?, ?, ?, ?)",
                u.escolaId(), n.turmaDisciplinaId(), u.id(), n.titulo().trim(), n.descricao(), n.link() == null || n.link().isBlank() ? null : n.link());
        notificacoes.criarParaTodos(notificacoes.alunosDaTurma((UUID) td.get("turma_id")), "MATERIAL",
                "Novo material em " + td.get("disciplina_nome") + ": " + n.titulo(), "/disciplinas/" + n.turmaDisciplinaId());
        auditoria.registrar("PUBLICAR_MATERIAL", "material", id, n.titulo());
        return Map.of("id", id);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public void excluir(@PathVariable UUID id) {
        Map<String, Object> m = db.um("select turma_disciplina_id from material where id = ?", id);
        acesso.podeEnsinar((UUID) m.get("turma_disciplina_id"));
        db.exec("delete from anexo where dono_tipo = 'MATERIAL' and dono_id = ?", id);
        db.exec("delete from material where id = ?", id);
        auditoria.registrar("EXCLUIR_MATERIAL", "material", id, null);
    }
}
