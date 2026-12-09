package com.conneck.estudante;

import com.conneck.compartilhado.ApiException;
import com.conneck.compartilhado.Db;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class MotorRecomendacao {
    static final int[] INTERVALO_REVISAO = {1, 3, 7, 21};
    private final Db db;

    public MotorRecomendacao(Db db) {
        this.db = db;
    }

    public static String foco(String etapa) {
        if (etapa == null) return "GERAL";
        return switch (etapa) {
            case "FUNDAMENTAL_I" -> "HABITOS";
            case "FUNDAMENTAL_II" -> "ENSINO_TECNICO";
            default -> "ENSINO_SUPERIOR";
        };
    }

    private Set<UUID> topicosDaEscola(UUID alunoId) {
        Set<UUID> r = new HashSet<>();
        db.lista("""
                select distinct c.topico_id from conteudo_aula c join turma_disciplina td on td.id = c.turma_disciplina_id
                join matricula m on m.turma_id = td.turma_id and m.aluno_id = ? and m.status = 'ATIVA' where c.topico_id is not null""", alunoId)
                .forEach(x -> r.add((UUID) x.get("topico_id")));
        return r;
    }

    public List<Map<String, Object>> recomendarProcessos(UUID alunoId, String etapa) {
        if ("FUNDAMENTAL_I".equals(etapa)) return List.of();
        Set<UUID> escola = topicosDaEscola(alunoId);
        LocalDate hoje = LocalDate.now();
        List<Map<String, Object>> r = new ArrayList<>();
        for (Map<String, Object> p : db.lista("""
                select p.* from processo_seletivo p where p.ativo and (?::text is null or p.etapa_alvo = ?)
                and not exists (select 1 from objetivo o where o.processo_id = p.id and o.usuario_id = ?)""", etapa, etapa, alunoId)) {
            List<String> motivos = new ArrayList<>();
            double score = 1;
            if (etapa != null) {
                motivos.add("Compatível com sua etapa escolar");
                score += 2;
            }
            LocalDate fim = (LocalDate) p.get("inscricao_fim");
            LocalDate ini = (LocalDate) p.get("inscricao_inicio");
            if (fim != null && !fim.isBefore(hoje)) {
                long dias = ChronoUnit.DAYS.between(hoje, fim);
                if (ini != null && !ini.isAfter(hoje)) {
                    motivos.add("Inscrições abertas até " + fim);
                    score += 3;
                } else if (dias <= 90) {
                    motivos.add("Inscrições se aproximando");
                    score += 1.5;
                }
            } else if (fim != null) {
                score -= 1;
            }
            List<UUID> mapeados = db.lista("select topico_id from processo_topico where processo_id = ? and status = 'VALIDADO'", p.get("id"))
                    .stream().map(x -> (UUID) x.get("topico_id")).toList();
            long comuns = mapeados.stream().filter(escola::contains).count();
            if (comuns > 0) {
                motivos.add(comuns + " conteúdo(s) exigido(s) já trabalhados na sua escola");
                score += Math.min(3, comuns * 0.5);
            }
            p.put("pontuacao", Math.round(score * 10) / 10.0);
            p.put("motivos", motivos);
            r.add(p);
        }
        r.sort(Comparator.comparingDouble((Map<String, Object> m) -> (Double) m.get("pontuacao")).reversed());
        return r;
    }

    public List<Map<String, Object>> conhecimentos(UUID alunoId, UUID processoId) {
        Set<UUID> escola = topicosDaEscola(alunoId);
        List<Map<String, Object>> r = db.lista("""
                select t.id, t.codigo, t.nome, t.area, t.etapa, pt.peso, pr.nivel, pr.fonte, pr.revisar_em,
                       (select count(*) from recurso_educacional re where re.topico_id = t.id and re.validado) as recursos
                from processo_topico pt join topico t on t.id = pt.topico_id
                left join progresso_topico pr on pr.topico_id = t.id and pr.usuario_id = ?
                where pt.processo_id = ? and pt.status = 'VALIDADO' order by pt.peso desc, t.area, t.nome""", alunoId, processoId);
        for (Map<String, Object> t : r) {
            Integer nivel = (Integer) t.get("nivel");
            t.put("trabalhado_na_escola", escola.contains((UUID) t.get("id")));
            t.put("situacao", nivel == null ? "NAO_AVALIADO" : nivel >= 3 ? "DOMINADO" : nivel >= 1 ? "EM_DESENVOLVIMENTO" : "A_DESENVOLVER");
        }
        return r;
    }

    private record Candidato(UUID topico, UUID processo, String motivo, double[] prioridade) {
    }

    @Transactional
    public int gerarPlano(UUID alunoId, int dias) {
        Map<Integer, Integer> disp = new HashMap<>();
        db.lista("select dia_semana, minutos from disponibilidade where usuario_id = ?", alunoId)
                .forEach(d -> disp.put((Integer) d.get("dia_semana"), (Integer) d.get("minutos")));
        if (disp.values().stream().mapToInt(Integer::intValue).sum() == 0)
            throw ApiException.invalido("Configure sua disponibilidade de estudo antes de gerar o plano.");
        LocalDate hoje = LocalDate.now();
        Set<UUID> escola = topicosDaEscola(alunoId);
        Map<UUID, Candidato> candidatos = new LinkedHashMap<>();
        for (Map<String, Object> t : db.lista("""
                select pt.topico_id, pt.processo_id, pt.peso, pr.nivel, pr.revisar_em, p.prova_data
                from objetivo o join processo_seletivo p on p.id = o.processo_id
                join processo_topico pt on pt.processo_id = p.id and pt.status = 'VALIDADO'
                left join progresso_topico pr on pr.topico_id = pt.topico_id and pr.usuario_id = o.usuario_id
                where o.usuario_id = ?""", alunoId)) {
            UUID topico = (UUID) t.get("topico_id");
            int nivel = t.get("nivel") == null ? 0 : (Integer) t.get("nivel");
            LocalDate revisar = (LocalDate) t.get("revisar_em");
            LocalDate prova = (LocalDate) t.get("prova_data");
            double urgencia = prova != null && !prova.isBefore(hoje) && ChronoUnit.DAYS.between(hoje, prova) <= 90 ? 2 : 1;
            int peso = (Integer) t.get("peso");
            String motivo;
            double prioridade;
            if (revisar != null && !revisar.isAfter(hoje.plusDays(dias))) {
                motivo = "REVISAO";
                prioridade = 3 + peso;
            } else if (nivel >= 3) {
                continue;
            } else {
                prioridade = peso * (3 - nivel) * urgencia;
                motivo = escola.contains(topico) ? "TRABALHADO_NA_ESCOLA" : peso >= 4 ? "PRIORIDADE_ALTA" : "CONTEUDO_EXIGIDO";
                if (escola.contains(topico)) prioridade += 1;
            }
            Candidato atual = candidatos.get(topico);
            if (atual == null || atual.prioridade()[0] < prioridade)
                candidatos.put(topico, new Candidato(topico, (UUID) t.get("processo_id"), motivo, new double[]{prioridade}));
        }
        if (candidatos.isEmpty()) throw ApiException.invalido("Defina ao menos um objetivo com conteúdos mapeados para gerar o plano.");
        db.exec("delete from plano_item where usuario_id = ? and data >= ? and status = 'PENDENTE'", alunoId, hoje);
        List<Candidato> lista = new ArrayList<>(candidatos.values());
        int criados = 0;
        for (int i = 0; i < dias; i++) {
            LocalDate dia = hoje.plusDays(i);
            int livre = disp.getOrDefault(dia.getDayOfWeek().getValue(), 0);
            Set<UUID> doDia = new HashSet<>();
            while (livre >= 20) {
                lista.sort(Comparator.comparingDouble((Candidato c) -> c.prioridade()[0]).reversed());
                Candidato escolhido = lista.stream().filter(c -> !doDia.contains(c.topico())).findFirst().orElse(null);
                if (escolhido == null) break;
                int bloco = Math.min(livre, 40);
                db.exec("insert into plano_item (usuario_id, topico_id, processo_id, data, minutos, motivo) values (?, ?, ?, ?, ?, ?)",
                        alunoId, escolhido.topico(), escolhido.processo(), dia, bloco, escolhido.motivo());
                escolhido.prioridade()[0] *= 0.45;
                doDia.add(escolhido.topico());
                livre -= bloco;
                criados++;
            }
        }
        return criados;
    }

    public void registrarNivel(UUID alunoId, UUID topicoId, int nivel, String fonte) {
        if (nivel < 0 || nivel > 3) throw ApiException.invalido("Nível inválido.");
        LocalDate revisar = LocalDate.now().plusDays(INTERVALO_REVISAO[nivel]);
        db.exec("""
                insert into progresso_topico (usuario_id, topico_id, nivel, fonte, revisar_em) values (?, ?, ?, ?, ?)
                on conflict (usuario_id, topico_id) do update set nivel = excluded.nivel, fonte = excluded.fonte, revisar_em = excluded.revisar_em, atualizado_em = now()""",
                alunoId, topicoId, nivel, fonte, revisar);
    }
}
