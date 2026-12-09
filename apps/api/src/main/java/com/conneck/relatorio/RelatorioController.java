package com.conneck.relatorio;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Auditoria;
import com.conneck.compartilhado.Db;
import com.conneck.compartilhado.Papel;
import com.conneck.compartilhado.SessaoUsuario;
import com.conneck.estudante.MotorRecomendacao;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
public class RelatorioController {
    private final Db db;
    private final Auditoria auditoria;

    public RelatorioController(Db db, Auditoria auditoria) {
        this.db = db;
        this.auditoria = auditoria;
    }

    private Exportador.Tabela tabela(String titulo, List<Map<String, Object>> linhas, LinkedHashMap<String, String> colunas) {
        List<List<Object>> dados = new ArrayList<>();
        for (Map<String, Object> l : linhas) {
            List<Object> r = new ArrayList<>();
            colunas.keySet().forEach(k -> r.add(l.get(k)));
            dados.add(r);
        }
        return new Exportador.Tabela(titulo, new ArrayList<>(colunas.values()), dados);
    }

    private static LinkedHashMap<String, String> cols(String... pares) {
        LinkedHashMap<String, String> m = new LinkedHashMap<>();
        for (int i = 0; i < pares.length; i += 2) m.put(pares[i], pares[i + 1]);
        return m;
    }

    private Exportador.Tabela montar(String tipo, LocalDate de, LocalDate ate, SessaoUsuario u) {
        return switch (tipo) {
            case "usuarios" -> {
                exigirGestao(u);
                yield tabela("Usuários da instituição", db.lista("""
                        select u.nome, u.email, u.papel, u.etapa, case when u.ativo then 'Ativo' else 'Inativo' end as situacao, t.nome as turma,
                               to_char(u.ultimo_acesso at time zone 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI') as ultimo_acesso
                        from usuario u left join matricula m on m.aluno_id = u.id and m.status = 'ATIVA' left join turma t on t.id = m.turma_id
                        where u.escola_id = ? order by u.papel, u.nome""", u.escolaId()),
                        cols("nome", "Nome", "email", "E-mail", "papel", "Perfil", "etapa", "Etapa", "situacao", "Situação", "turma", "Turma", "ultimo_acesso", "Último acesso"));
            }
            case "entregas" -> {
                if (u.papel() == Papel.ALUNO || u.escolaId() == null) throw ApiException.negado();
                yield tabela("Atividades e entregas", db.lista("""
                        select t.nome as turma, d.nome as disciplina, a.titulo, to_char(a.prazo at time zone 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI') as prazo,
                               (select count(*) from matricula m where m.turma_id = td.turma_id and m.status = 'ATIVA') as alunos,
                               count(e.id) filter (where e.enviada_em is not null) as entregues,
                               count(e.id) filter (where e.status = 'ATRASADA' or (e.status = 'CORRIGIDA' and e.enviada_em > a.prazo)) as atrasadas,
                               count(e.id) filter (where e.status = 'CORRIGIDA') as corrigidas,
                               round(avg(e.nota), 2) as media
                        from atividade a join turma_disciplina td on td.id = a.turma_disciplina_id join turma t on t.id = td.turma_id
                        join disciplina d on d.id = td.disciplina_id left join entrega e on e.atividade_id = a.id
                        where a.publicada_em::date between ? and ? and (? <> 'PROFESSOR' or a.professor_id = ?)
                        group by t.nome, d.nome, a.id, a.titulo, a.prazo, td.turma_id order by t.nome, d.nome, a.prazo""", de, ate, u.papel().name(), u.id()),
                        cols("turma", "Turma", "disciplina", "Disciplina", "titulo", "Atividade", "prazo", "Prazo", "alunos", "Alunos", "entregues", "Entregues",
                                "atrasadas", "Atrasadas", "corrigidas", "Corrigidas", "media", "Média"));
            }
            case "engajamento" -> {
                exigirGestao(u);
                yield tabela("Engajamento estudantil", db.lista("""
                        select t.nome as turma, count(distinct m.aluno_id) as alunos,
                               count(distinct m.aluno_id) filter (where us.ultimo_acesso::date between ? and ?) as ativos_periodo,
                               count(distinct o.usuario_id) as com_objetivo,
                               count(distinct pi.usuario_id) filter (where pi.status = 'CONCLUIDO' and pi.data between ? and ?) as estudando,
                               count(distinct cl.usuario_id) as leram_comunicados
                        from turma t join matricula m on m.turma_id = t.id and m.status = 'ATIVA' join usuario us on us.id = m.aluno_id
                        left join objetivo o on o.usuario_id = m.aluno_id
                        left join plano_item pi on pi.usuario_id = m.aluno_id
                        left join comunicado_leitura cl on cl.usuario_id = m.aluno_id and cl.lido_em::date between ? and ?
                        group by t.nome order by t.nome""", de, ate, de, ate, de, ate),
                        cols("turma", "Turma", "alunos", "Alunos", "ativos_periodo", "Acessaram no período", "com_objetivo", "Com objetivo definido",
                                "estudando", "Concluíram estudos", "leram_comunicados", "Leram comunicados"));
            }
            case "instituicoes" -> {
                if (u.papel() != Papel.ADMIN_CK) throw ApiException.negado();
                yield tabela("Instituições", db.lista("""
                        select e.nome, e.cnpj, e.cidade || '/' || e.uf as local, e.status, (select count(*) from usuario u where u.escola_id = e.id) as usuarios,
                               e.limite_usuarios, round((select coalesce(sum(a.tamanho), 0) from anexo a where a.escola_id = e.id) / 1048576.0, 1) as armazenamento_mb,
                               e.limite_armazenamento_mb, to_char(e.criado_em, 'DD/MM/YYYY') as solicitada_em
                        from escola e order by e.nome"""),
                        cols("nome", "Instituição", "cnpj", "CNPJ", "local", "Cidade/UF", "status", "Status", "usuarios", "Usuários", "limite_usuarios", "Limite",
                                "armazenamento_mb", "Armazenamento (MB)", "limite_armazenamento_mb", "Limite (MB)", "solicitada_em", "Solicitada em"));
            }
            default -> throw ApiException.naoEncontrado();
        };
    }

    private static void exigirGestao(SessaoUsuario u) {
        if (u.escolaId() == null || !u.eh(Papel.GESTOR, Papel.SECRETARIA)) throw ApiException.negado();
    }

    @GetMapping("/api/relatorios/{tipo}")
    public ResponseEntity<?> relatorio(@PathVariable String tipo, @RequestParam(defaultValue = "json") String formato,
                                       @RequestParam(required = false) LocalDate de, @RequestParam(required = false) LocalDate ate) throws Exception {
        SessaoUsuario u = Atual.u();
        LocalDate fim = ate == null ? LocalDate.now() : ate;
        LocalDate inicio = de == null ? fim.minusDays(30) : de;
        Exportador.Tabela t = montar(tipo, inicio, fim, u);
        if ("json".equals(formato)) return ResponseEntity.ok(Map.of("titulo", t.titulo(), "colunas", t.colunas(), "linhas", t.linhas()));
        byte[] corpo;
        MediaType mt;
        switch (formato) {
            case "csv" -> {
                corpo = Exportador.csv(t);
                mt = new MediaType("text", "csv", java.nio.charset.StandardCharsets.UTF_8);
            }
            case "xlsx" -> {
                corpo = Exportador.xlsx(t);
                mt = MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
            }
            case "pdf" -> {
                corpo = Exportador.pdf(t);
                mt = MediaType.APPLICATION_PDF;
            }
            default -> throw ApiException.invalido("Formato inválido.");
        }
        auditoria.registrar("EXPORTAR_RELATORIO", "relatorio", tipo, formato);
        return ResponseEntity.ok().contentType(mt)
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename("conneck-" + tipo + "-" + fim + "." + formato).build().toString())
                .body(corpo);
    }

    @GetMapping("/api/inicio")
    public Map<String, Object> inicio() {
        SessaoUsuario u = Atual.u();
        Map<String, Object> r = new LinkedHashMap<>();
        r.put("papel", u.papel());
        r.put("nao_lidas", db.contar("select count(*) from notificacao where usuario_id = ? and lida_em is null", u.id()));
        switch (u.papel()) {
            case ADMIN_CK -> {
                r.put("instituicoes_pendentes", db.contar("select count(*) from escola where status = 'PENDENTE'"));
                r.put("oportunidades_em_analise", db.contar("select count(*) from oportunidade where status = 'EM_ANALISE'"));
                r.put("mapeamentos_propostos", db.contar("select count(*) from processo_topico where status = 'PROPOSTO'"));
                r.put("instituicoes_ativas", db.contar("select count(*) from escola where status = 'APROVADA'"));
            }
            case GESTOR, SECRETARIA -> {
                r.put("alunos", db.contar("select count(*) from usuario where escola_id = ? and papel = 'ALUNO' and ativo", u.escolaId()));
                r.put("professores", db.contar("select count(*) from usuario where escola_id = ? and papel = 'PROFESSOR' and ativo", u.escolaId()));
                r.put("contas_pendentes", db.contar("select count(*) from usuario where escola_id = ? and senha_hash is null", u.escolaId()));
                r.put("ptds_em_analise", db.contar("select count(*) from ptd where status = 'EM_ANALISE'"));
                r.put("turmas_sem_professor", db.contar("select count(*) from turma_disciplina where professor_id is null"));
                r.put("comunicados_recentes", db.lista("select id, titulo, categoria, publicado_em from comunicado order by publicado_em desc limit 5"));
            }
            case PROFESSOR -> {
                r.put("a_corrigir", db.contar("select count(*) from entrega e join atividade a on a.id = e.atividade_id where a.professor_id = ? and e.status in ('ENVIADA','ATRASADA')", u.id()));
                r.put("duvidas_abertas", db.contar("select count(*) from duvida d join turma_disciplina td on td.id = d.turma_disciplina_id where td.professor_id = ? and d.resposta is null", u.id()));
                r.put("turmas", db.contar("select count(distinct turma_id) from turma_disciplina where professor_id = ?", u.id()));
                r.put("proximos_prazos", db.lista("select id, titulo, prazo from atividade where professor_id = ? and prazo > now() order by prazo limit 5", u.id()));
            }
            case ALUNO -> {
                String etapa = db.valor(String.class, "select etapa from usuario where id = ?", u.id()).orElse(null);
                r.put("etapa", etapa);
                r.put("foco", MotorRecomendacao.foco(etapa));
                r.put("pendentes", db.lista("""
                        select a.id, a.titulo, a.prazo, d.nome as disciplina_nome from atividade a join turma_disciplina td on td.id = a.turma_disciplina_id
                        join disciplina d on d.id = td.disciplina_id join matricula m on m.turma_id = td.turma_id and m.aluno_id = ? and m.status = 'ATIVA'
                        left join entrega e on e.atividade_id = a.id and e.aluno_id = m.aluno_id
                        where (e.id is null or e.status in ('REENVIO_SOLICITADO','RASCUNHO')) and (a.prazo is null or a.prazo > now() or a.aceita_atraso)
                        order by a.prazo nulls last limit 5""", u.id()));
                r.put("estudo_hoje", db.lista("""
                        select pi.id, t.nome as topico_nome, pi.minutos, pi.status from plano_item pi join topico t on t.id = pi.topico_id
                        where pi.usuario_id = ? and pi.data = current_date order by pi.id""", u.id()));
                r.put("comunicados_nao_lidos", db.contar("""
                        select count(*) from comunicado c where not exists (select 1 from comunicado_leitura l where l.comunicado_id = c.id and l.usuario_id = ?)
                        and (c.turma_id is null and c.turma_disciplina_id is null
                             or c.turma_id in (select turma_id from matricula where aluno_id = ? and status = 'ATIVA')
                             or c.turma_disciplina_id in (select td.id from turma_disciplina td join matricula m on m.turma_id = td.turma_id where m.aluno_id = ? and m.status = 'ATIVA'))""",
                        u.id(), u.id(), u.id()));
                r.put("objetivos", db.contar("select count(*) from objetivo where usuario_id = ?", u.id()));
            }
        }
        return r;
    }
}
