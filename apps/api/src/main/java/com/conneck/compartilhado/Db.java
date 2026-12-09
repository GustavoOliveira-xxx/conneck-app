package com.conneck.compartilhado;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Component
public class Db {
    private final JdbcClient jdbc;

    public Db(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    private static Map<String, Object> normalizar(Map<String, Object> linha) {
        Map<String, Object> m = new LinkedHashMap<>();
        linha.forEach((k, v) -> {
            if (v instanceof Timestamp t) v = t.toInstant();
            else if (v instanceof java.sql.Date d) v = d.toLocalDate();
            m.put(k, v);
        });
        return m;
    }

    public List<Map<String, Object>> lista(String sql, Object... p) {
        List<Map<String, Object>> r = new ArrayList<>();
        for (Map<String, Object> l : jdbc.sql(sql).params(p).query().listOfRows()) r.add(normalizar(l));
        return r;
    }

    public Optional<Map<String, Object>> talvez(String sql, Object... p) {
        List<Map<String, Object>> r = lista(sql, p);
        return r.isEmpty() ? Optional.empty() : Optional.of(r.get(0));
    }

    public Map<String, Object> um(String sql, Object... p) {
        return talvez(sql, p).orElseThrow(ApiException::naoEncontrado);
    }

    public <T> Optional<T> valor(Class<T> tipo, String sql, Object... p) {
        return jdbc.sql(sql).params(p).query(tipo).optional();
    }

    public long contar(String sql, Object... p) {
        return valor(Long.class, sql, p).orElse(0L);
    }

    public boolean existe(String sql, Object... p) {
        return valor(Integer.class, "select 1 where exists (" + sql + ")", p).isPresent();
    }

    public int exec(String sql, Object... p) {
        return jdbc.sql(sql).params(p).update();
    }

    public UUID inserir(String sql, Object... p) {
        return jdbc.sql(sql + " returning id").params(p).query(UUID.class).single();
    }

    public void exigir(int linhas) {
        if (linhas == 0) throw ApiException.naoEncontrado();
    }
}
