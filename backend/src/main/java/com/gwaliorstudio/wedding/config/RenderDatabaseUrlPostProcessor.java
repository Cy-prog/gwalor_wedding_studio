package com.gwaliorstudio.wedding.config;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

/**
 * Converts Render / Heroku style DATABASE_URL (postgres:// or postgresql://)
 * into a standard JDBC URL so Blueprint deploys work out of the box.
 */
public class RenderDatabaseUrlPostProcessor implements EnvironmentPostProcessor {

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        String rawUrl = environment.getProperty("DATABASE_URL");
        if (rawUrl == null || rawUrl.isBlank() || rawUrl.startsWith("jdbc:")) {
            return;
        }
        if (!rawUrl.startsWith("postgres://") && !rawUrl.startsWith("postgresql://")) {
            return;
        }

        try {
            String normalized = rawUrl.startsWith("postgres://")
                    ? "postgresql://" + rawUrl.substring("postgres://".length())
                    : rawUrl;
            URI uri = URI.create(normalized);
            String host = uri.getHost();
            int port = uri.getPort() > 0 ? uri.getPort() : 5432;
            String path = uri.getPath();
            String query = uri.getRawQuery();
            String jdbcUrl = "jdbc:postgresql://" + host + ":" + port + (path != null ? path : "")
                    + (query != null && !query.isBlank() ? "?" + query : "");

            Map<String, Object> overrides = new HashMap<>();
            overrides.put("spring.datasource.url", jdbcUrl);

            String userInfo = uri.getUserInfo();
            if (userInfo != null && !userInfo.isBlank()) {
                int colon = userInfo.indexOf(':');
                if (colon > 0) {
                    overrides.put("spring.datasource.username", userInfo.substring(0, colon));
                    overrides.put("spring.datasource.password", userInfo.substring(colon + 1));
                } else {
                    overrides.put("spring.datasource.username", userInfo);
                }
            }

            environment.getPropertySources().addFirst(new MapPropertySource("renderDatabaseUrl", overrides));
        } catch (Exception ignored) {
            // Fall back to existing datasource properties if URL cannot be parsed
        }
    }
}
