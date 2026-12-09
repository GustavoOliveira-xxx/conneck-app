package com.conneck.comunicacao;

import com.conneck.compartilhado.Atual;
import com.conneck.compartilhado.Db;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

@Component
public class Rotinas {
    private static final Logger log = LoggerFactory.getLogger(Rotinas.class);
    private final Db db;
    private final Notificacoes notificacoes;

    public Rotinas(Db db, Notificacoes notificacoes) {
        this.db = db;
        this.notificacoes = notificacoes;
    }

    @Scheduled(cron = "${conneck.rotinas.cron:0 15 * * * *}")
    public void executar() {
        Atual.comoSistema(() -> {
            int expiradas = db.exec("update oportunidade set status = 'EXPIRADA', atualizado_em = now() where status in ('PUBLICADA','EM_ANALISE') and inscricao_ate < current_date");
            if (expiradas > 0) log.info("{} oportunidade(s) expirada(s)", expiradas);
            lembrarProcessos();
            lembrarFavoritas();
            db.exec("delete from token_uso_unico where expira_em < now() - interval '30 days'");
        });
    }

    private void lembrarProcessos() {
        String hoje = LocalDate.now().toString();
        for (Map<String, Object> r : db.lista("""
                select o.usuario_id, p.id, p.nome, p.inscricao_inicio, p.inscricao_fim, p.prova_data from objetivo o join processo_seletivo p on p.id = o.processo_id
                join usuario u on u.id = o.usuario_id and u.ativo
                where p.ativo and (p.inscricao_inicio = current_date or p.inscricao_fim between current_date and current_date + 7
                   or p.prova_data between current_date and current_date + 7)""")) {
            LocalDate fim = (LocalDate) r.get("inscricao_fim");
            LocalDate ini = (LocalDate) r.get("inscricao_inicio");
            String titulo;
            if (ini != null && ini.equals(LocalDate.now())) titulo = "Inscrições abertas: " + r.get("nome");
            else if (fim != null && !fim.isBefore(LocalDate.now()) && !fim.isAfter(LocalDate.now().plusDays(7))) titulo = "Inscrições terminam em " + fim + ": " + r.get("nome");
            else titulo = "Prova em " + r.get("prova_data") + ": " + r.get("nome");
            notificacoes.criar((UUID) r.get("usuario_id"), "LEMBRETE", titulo, "/oportunidades-academicas/" + r.get("id"), "processo:" + r.get("id") + ":" + hoje);
        }
    }

    private void lembrarFavoritas() {
        for (Map<String, Object> r : db.lista("""
                select f.usuario_id, o.id, o.titulo, o.inscricao_ate from favorito f join oportunidade o on o.id = f.oportunidade_id
                where o.status = 'PUBLICADA' and o.inscricao_ate between current_date and current_date + 3""")) {
            notificacoes.criar((UUID) r.get("usuario_id"), "LEMBRETE", "Inscrição termina em " + r.get("inscricao_ate") + ": " + r.get("titulo"),
                    "/oportunidades/" + r.get("id"), "oportunidade:" + r.get("id"));
        }
    }
}
