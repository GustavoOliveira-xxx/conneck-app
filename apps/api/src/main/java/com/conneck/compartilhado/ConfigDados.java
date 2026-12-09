package com.conneck.compartilhado;

import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.sql.DataSource;

@Configuration
public class ConfigDados {

    @Bean
    static BeanPostProcessor contextoDataSource() {
        return new BeanPostProcessor() {
            @Override
            public Object postProcessAfterInitialization(Object bean, String nome) {
                if (bean instanceof DataSource ds && "dataSource".equals(nome) && !(bean instanceof ContextoDataSource)) {
                    return new ContextoDataSource(ds);
                }
                return bean;
            }
        };
    }
}
