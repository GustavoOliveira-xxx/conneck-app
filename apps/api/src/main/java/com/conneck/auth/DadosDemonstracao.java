package com.conneck.auth;

import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Db;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Component
@Profile("demo")
@Order(2)
public class DadosDemonstracao implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(DadosDemonstracao.class);
    private static final String CNPJ = "11222333000181";
    private final Db db;
    private final PasswordEncoder encoder;
    private final TransactionTemplate tx;
    private final String senha;

    public DadosDemonstracao(Db db, PasswordEncoder encoder, TransactionTemplate tx, @Value("${DEMO_PASSWORD:Demo2027conneck}") String senha) {
        this.db = db;
        this.encoder = encoder;
        this.tx = tx;
        this.senha = senha;
    }

    @Override
    public void run(ApplicationArguments args) {
        Atual.comoSistema(() -> tx.executeWithoutResult(s -> {
            if (db.existe("select 1 from escola where cnpj = ?", CNPJ)) return;
            criar();
            log.info("Dados de demonstração criados. Senha padrão das contas demo: definida em DEMO_PASSWORD");
        }));
    }

    private UUID usuario(UUID escola, String nome, String email, String papel, String etapa) {
        return db.inserir("insert into usuario (escola_id, nome, email, senha_hash, papel, etapa, ativo) values (?, ?, ?, ?, ?, ?, true)",
                escola, nome, email, encoder.encode(senha), papel, etapa);
    }

    private void criar() {
        LocalDate hoje = LocalDate.now();
        UUID escola = db.inserir("""
                insert into escola (nome, cnpj, email, cidade, uf, representante_nome, representante_email, representante_cargo, status, analisado_em)
                values ('[DEMO] Escola Estadual Horizonte', ?, 'contato@demo.conneck.local', 'São Paulo', 'SP', 'Gestão Demo', 'gestao@demo.conneck.local', 'Diretoria', 'APROVADA', now())""", CNPJ);
        if (!db.existe("select 1 from usuario where papel = 'ADMIN_CK'")) usuario(null, "[DEMO] Administração CK", "admin@demo.conneck.local", "ADMIN_CK", null);
        usuario(escola, "[DEMO] Gestão Horizonte", "gestao@demo.conneck.local", "GESTOR", null);
        usuario(escola, "[DEMO] Secretaria Horizonte", "secretaria@demo.conneck.local", "SECRETARIA", null);
        UUID prof = usuario(escola, "[DEMO] Prof. Ana Souza", "professora@demo.conneck.local", "PROFESSOR", null);
        UUID aluno = usuario(escola, "[DEMO] Lucas Pereira", "aluno@demo.conneck.local", "ALUNO", "MEDIO");
        UUID aluna = usuario(escola, "[DEMO] Marina Costa", "aluna9@demo.conneck.local", "ALUNO", "FUNDAMENTAL_II");
        UUID periodo = db.inserir("insert into periodo_letivo (escola_id, nome, inicio, fim) values (?, ?, ?, ?)", escola, "Ano letivo " + hoje.getYear(),
                LocalDate.of(hoje.getYear(), 2, 1), LocalDate.of(hoje.getYear(), 12, 20));
        UUID medio = db.inserir("insert into curso (escola_id, nome, etapa) values (?, 'Ensino Médio', 'MEDIO')", escola);
        UUID fund = db.inserir("insert into curso (escola_id, nome, etapa) values (?, 'Ensino Fundamental II', 'FUNDAMENTAL_II')", escola);
        UUID t2a = db.inserir("insert into turma (escola_id, curso_id, periodo_id, nome, serie, ano_letivo) values (?, ?, ?, '2º A', '2ª série', ?)", escola, medio, periodo, hoje.getYear());
        UUID t9b = db.inserir("insert into turma (escola_id, curso_id, periodo_id, nome, serie, ano_letivo) values (?, ?, ?, '9º B', '9º ano', ?)", escola, fund, periodo, hoje.getYear());
        UUID mat = db.inserir("insert into disciplina (escola_id, nome, area) values (?, 'Matemática', 'Matemática')", escola);
        UUID por = db.inserir("insert into disciplina (escola_id, nome, area) values (?, 'Língua Portuguesa', 'Linguagens')", escola);
        UUID tdMat = db.inserir("insert into turma_disciplina (escola_id, turma_id, disciplina_id, professor_id) values (?, ?, ?, ?)", escola, t2a, mat, prof);
        db.inserir("insert into turma_disciplina (escola_id, turma_id, disciplina_id, professor_id) values (?, ?, ?, null)", escola, t2a, por);
        db.inserir("insert into turma_disciplina (escola_id, turma_id, disciplina_id, professor_id) values (?, ?, ?, ?)", escola, t9b, mat, prof);
        db.exec("insert into matricula (escola_id, aluno_id, turma_id) values (?, ?, ?)", escola, aluno, t2a);
        db.exec("insert into matricula (escola_id, aluno_id, turma_id) values (?, ?, ?)", escola, aluna, t9b);

        Map<String, UUID> topicos = new HashMap<>();
        String[][] lista = {
                {"DEMO-MAT-01", "Funções do 1º grau", "Matemática", "MEDIO"},
                {"DEMO-MAT-02", "Porcentagem e juros", "Matemática", "MEDIO"},
                {"DEMO-MAT-03", "Geometria plana: áreas", "Matemática", "FUNDAMENTAL_II"},
                {"DEMO-MAT-04", "Equações do 2º grau", "Matemática", "FUNDAMENTAL_II"},
                {"DEMO-LIN-01", "Interpretação de texto", "Linguagens", "MEDIO"},
                {"DEMO-LIN-02", "Texto dissertativo-argumentativo", "Linguagens", "MEDIO"},
                {"DEMO-CN-01", "Ecologia e meio ambiente", "Ciências da Natureza", "MEDIO"}};
        for (String[] t : lista)
            topicos.put(t[0], db.inserir("insert into topico (codigo, nome, area, etapa) values (?, ?, ?, ?)", t[0], t[1], t[2], t[3]));
        UUID enem = db.inserir("""
                insert into processo_seletivo (nome, tipo, etapa_alvo, descricao, requisitos, etapas, inscricao_inicio, inscricao_fim, prova_data, site_oficial)
                values ('[DEMO] Exame nacional do ensino médio', 'ENEM', 'MEDIO', 'Processo fictício para demonstração. Consulte sempre o site oficial.',
                'Estar cursando ou ter concluído o ensino médio.', 'Inscrição, pagamento ou isenção, provas, resultado.', ?, ?, ?, 'https://www.gov.br/inep')""",
                hoje.minusDays(5), hoje.plusDays(20), hoje.plusDays(120));
        UUID etec = db.inserir("""
                insert into processo_seletivo (nome, tipo, etapa_alvo, descricao, requisitos, etapas, inscricao_inicio, inscricao_fim, prova_data, site_oficial)
                values ('[DEMO] Vestibulinho de ensino técnico', 'ETEC', 'FUNDAMENTAL_II', 'Processo fictício para demonstração. Consulte sempre o site oficial.',
                'Ter concluído ou estar concluindo o 9º ano.', 'Inscrição, prova, resultado e matrícula.', ?, ?, ?, 'https://www.vestibulinhoetec.com.br')""",
                hoje.plusDays(10), hoje.plusDays(40), hoje.plusDays(70));
        for (String[] m : new String[][]{{"DEMO-MAT-01", "5"}, {"DEMO-MAT-02", "4"}, {"DEMO-LIN-01", "5"}, {"DEMO-LIN-02", "5"}, {"DEMO-CN-01", "3"}})
            db.exec("insert into processo_topico (processo_id, topico_id, peso, status) values (?, ?, ?, 'VALIDADO')", enem, topicos.get(m[0]), Integer.parseInt(m[1]));
        for (String[] m : new String[][]{{"DEMO-MAT-03", "4"}, {"DEMO-MAT-04", "5"}})
            db.exec("insert into processo_topico (processo_id, topico_id, peso, status) values (?, ?, ?, 'VALIDADO')", etec, topicos.get(m[0]), Integer.parseInt(m[1]));
        db.exec("insert into recurso_educacional (topico_id, titulo, url, tipo, fonte, validado) values (?, 'Funções: videoaulas', 'https://pt.khanacademy.org/math', 'VIDEO', 'Khan Academy', true)", topicos.get("DEMO-MAT-01"));
        db.exec("insert into recurso_educacional (topico_id, titulo, url, tipo, fonte, validado) values (?, 'Redação: competências avaliadas', 'https://www.gov.br/inep', 'TEXTO', 'INEP', true)", topicos.get("DEMO-LIN-02"));
        db.exec("insert into conteudo_aula (escola_id, turma_disciplina_id, data, descricao, topico_id, registrado_por) values (?, ?, ?, 'Introdução a funções afins', ?, ?)",
                escola, tdMat, hoje.minusDays(3), topicos.get("DEMO-MAT-01"), prof);
        db.exec("""
                insert into atividade (escola_id, turma_disciplina_id, professor_id, titulo, descricao, tipo, prazo, nota_maxima)
                values (?, ?, ?, '[DEMO] Lista de funções afins', 'Resolva os exercícios 1 a 10 do material.', 'ATIVIDADE', ?, 10)""",
                escola, tdMat, prof, Timestamp.from(Instant.now().plus(5, ChronoUnit.DAYS)));
        db.exec("""
                insert into comunicado (escola_id, autor_id, titulo, corpo, categoria, exige_ciencia)
                select ?, id, '[DEMO] Reunião de planejamento', 'Comunicado fictício de demonstração.', 'REUNIAO', true from usuario where email = 'gestao@demo.conneck.local'""", escola);
        db.exec("""
                insert into oportunidade (titulo, organizacao, tipo, descricao, modalidade, etapa_minima, inscricao_ate, link_oficial, status, criado_por)
                select '[DEMO] Programa de aprendizagem', 'Empresa fictícia', 'APRENDIZ', 'Oportunidade fictícia para demonstração.', 'PRESENCIAL', 'MEDIO', ?, 'https://www.gov.br/trabalho-e-emprego', 'PUBLICADA', id
                from usuario where papel = 'ADMIN_CK' limit 1""", hoje.plusDays(30));
    }
}
