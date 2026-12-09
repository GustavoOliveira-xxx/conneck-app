package com.conneck.compartilhado;

import org.springframework.jdbc.datasource.DelegatingDataSource;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class ContextoDataSource extends DelegatingDataSource {
    private static final ThreadLocal<Boolean> RESOLVENDO = ThreadLocal.withInitial(() -> false);

    public ContextoDataSource(DataSource alvo) {
        super(alvo);
    }

    @Override
    public Connection getConnection() throws SQLException {
        return aplicar(super.getConnection());
    }

    @Override
    public Connection getConnection(String usuario, String senha) throws SQLException {
        return aplicar(super.getConnection(usuario, senha));
    }

    private Connection aplicar(Connection c) throws SQLException {
        String escola = "";
        boolean bypass = Atual.sistema();
        if (!RESOLVENDO.get()) {
            RESOLVENDO.set(true);
            try {
                var sessao = Atual.talvez();
                if (sessao.isPresent()) {
                    if (sessao.get().papel() == Papel.ADMIN_CK) bypass = true;
                    else if (sessao.get().escolaId() != null) escola = sessao.get().escolaId().toString();
                }
            } catch (RuntimeException e) {
                c.close();
                throw e;
            } finally {
                RESOLVENDO.set(false);
            }
        }
        try (PreparedStatement ps = c.prepareStatement("select set_config('app.escola_id', ?, false), set_config('app.bypass', ?, false)")) {
            ps.setString(1, escola);
            ps.setString(2, bypass ? "on" : "off");
            ps.execute();
        } catch (SQLException e) {
            c.close();
            throw e;
        }
        return c;
    }
}
