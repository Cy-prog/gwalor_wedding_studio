package com.gwaliorstudio.wedding;

import static org.assertj.core.api.Assertions.assertThat;

import com.gwaliorstudio.wedding.config.RenderDatabaseUrlPostProcessor;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.core.env.MapPropertySource;
import org.springframework.mock.env.MockEnvironment;

class RenderDatabaseUrlPostProcessorTest {

    @Test
    void convertsRenderPostgresConnectionStringToJdbcUrl() {
        MockEnvironment env = new MockEnvironment();
        env.getPropertySources().addFirst(new MapPropertySource("test", Map.of(
                "DATABASE_URL", "postgresql://wedding_user:secret123@dpg-host.oregon-postgres.render.com:5432/wedding_studio"
        )));

        new RenderDatabaseUrlPostProcessor().postProcessEnvironment(env, new SpringApplication());

        assertThat(env.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:postgresql://dpg-host.oregon-postgres.render.com:5432/wedding_studio");
        assertThat(env.getProperty("spring.datasource.username")).isEqualTo("wedding_user");
        assertThat(env.getProperty("spring.datasource.password")).isEqualTo("secret123");
    }
}
