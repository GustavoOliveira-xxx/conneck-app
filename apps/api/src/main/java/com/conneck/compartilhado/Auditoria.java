package com.conneck.compartilhado;

import org.springframework.stereotype.Service;

@Service
public class Auditoria {
    private final Db db;

    public Auditoria(Db db) {
        this.db = db;
    }

    public void registrar(String acao, String entidade, Object entidadeId, String detalhe) {
        var u = Atual.talvez();
        db.exec("insert into auditoria (escola_id, usuario_id, acao, entidade, entidade_id, detalhe) values (?, ?, ?, ?, ?, ?)",
                u.map(SessaoUsuario::escolaId).orElse(null), u.map(SessaoUsuario::id).orElse(null),
                acao, entidade, entidadeId == null ? null : entidadeId.toString(), detalhe);
    }

    public void registrarEscola(java.util.UUID escolaId, String acao, String entidade, Object entidadeId, String detalhe) {
        var u = Atual.talvez();
        db.exec("insert into auditoria (escola_id, usuario_id, acao, entidade, entidade_id, detalhe) values (?, ?, ?, ?, ?, ?)",
                escolaId, u.map(SessaoUsuario::id).orElse(null), acao, entidade, entidadeId == null ? null : entidadeId.toString(), detalhe);
    }
}
