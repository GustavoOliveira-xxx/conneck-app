package com.conneck.escola;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;

@Component
public class Acesso {
    private final Db db;

    public Acesso(Db db) {
        this.db = db;
    }

    public SessaoUsuario escolar() {
        SessaoUsuario u = Atual.u();
        if (u.escolaId() == null) throw ApiException.negado();
        return u;
    }

    public SessaoUsuario gestao() {
        SessaoUsuario u = escolar();
        if (!u.eh(Papel.GESTOR, Papel.SECRETARIA)) throw ApiException.negado();
        return u;
    }

    public Map<String, Object> vinculo(UUID turmaDisciplinaId) {
        return db.um("""
                select td.*, t.nome as turma_nome, d.nome as disciplina_nome from turma_disciplina td
                join turma t on t.id = td.turma_id join disciplina d on d.id = td.disciplina_id where td.id = ?""", turmaDisciplinaId);
    }

    public Map<String, Object> podeEnsinar(UUID turmaDisciplinaId) {
        SessaoUsuario u = escolar();
        Map<String, Object> td = vinculo(turmaDisciplinaId);
        if (u.papel() == Papel.PROFESSOR && !u.id().equals(td.get("professor_id"))) throw ApiException.negado();
        if (u.papel() == Papel.ALUNO) throw ApiException.negado();
        return td;
    }

    public Map<String, Object> podeVer(UUID turmaDisciplinaId) {
        SessaoUsuario u = escolar();
        Map<String, Object> td = vinculo(turmaDisciplinaId);
        if (u.papel() == Papel.ALUNO && !alunoDaTurma(u.id(), (UUID) td.get("turma_id"))) throw ApiException.negado();
        if (u.papel() == Papel.PROFESSOR && !u.id().equals(td.get("professor_id"))) throw ApiException.negado();
        return td;
    }

    public boolean alunoDaTurma(UUID alunoId, UUID turmaId) {
        return db.existe("select 1 from matricula where aluno_id = ? and turma_id = ? and status = 'ATIVA'", alunoId, turmaId);
    }

    public UUID turmaDoAluno(UUID alunoId) {
        return db.valor(UUID.class, "select turma_id from matricula where aluno_id = ? and status = 'ATIVA'", alunoId).orElse(null);
    }

    public void limiteUsuarios(UUID escolaId, int novos) {
        long atuais = db.contar("select count(*) from usuario where escola_id = ?", escolaId);
        long limite = db.contar("select limite_usuarios from escola where id = ?", escolaId);
        if (atuais + novos > limite)
            throw ApiException.invalido("Limite de usuários da instituição atingido (" + limite + "). Solicite ampliação à CK.");
    }
}
