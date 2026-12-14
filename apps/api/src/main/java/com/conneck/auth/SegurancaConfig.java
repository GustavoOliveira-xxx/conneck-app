package com.conneck.auth;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.logout.HttpStatusReturningLogoutSuccessHandler;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.header.writers.DelegatingRequestMatcherHeaderWriter;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter;
import org.springframework.security.web.header.writers.StaticHeadersWriter;
import org.springframework.security.web.util.matcher.NegatedRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;

@Configuration
@EnableMethodSecurity
public class SegurancaConfig {

    private static final String CSP_APP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
    private static final String CSP_PAGINA_INICIAL = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
    private static final RequestMatcher PAGINA_INICIAL = req -> {
        String caminho = req.getRequestURI().substring(req.getContextPath().length());
        return caminho.equals("/") || caminho.equals("/inicio") || caminho.startsWith("/inicio/");
    };

    @Bean
    SecurityFilterChain filtros(HttpSecurity http, SecurityContextRepository repo) throws Exception {
        http.csrf(c -> c.disable())
                .securityContext(s -> s.securityContextRepository(repo))
                .authorizeHttpRequests(a -> a
                        .requestMatchers("/api/publico/**", "/api/auth/**").permitAll()
                        .requestMatchers("/api/**").authenticated()
                        .anyRequest().permitAll())
                .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .formLogin(f -> f.disable())
                .httpBasic(b -> b.disable())
                .headers(h -> h
                        // A política padrão vale para o app inteiro. Só a página inicial (/ e /inicio/**) recebe
                        // 'wasm-unsafe-eval' e blob: em connect-src, usados pelo decodificador meshopt e pelas
                        // texturas do mascote 3D.
                        .addHeaderWriter(new DelegatingRequestMatcherHeaderWriter(PAGINA_INICIAL,
                                new StaticHeadersWriter("Content-Security-Policy", CSP_PAGINA_INICIAL)))
                        .addHeaderWriter(new DelegatingRequestMatcherHeaderWriter(new NegatedRequestMatcher(PAGINA_INICIAL),
                                new StaticHeadersWriter("Content-Security-Policy", CSP_APP)))
                        .referrerPolicy(r -> r.policy(ReferrerPolicyHeaderWriter.ReferrerPolicy.SAME_ORIGIN)))
                .logout(l -> l.logoutUrl("/api/auth/sair").logoutSuccessHandler(new HttpStatusReturningLogoutSuccessHandler(HttpStatus.NO_CONTENT)));
        return http.build();
    }

    @Bean
    SecurityContextRepository securityContextRepository() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
